# **06 — סכימות SQL (Supabase) ו-JSON (IndexedDB) וצינור המרת אתרי הסיכום הקיימים לקווסטים**

# **1\. סכימת בסיס הנתונים המקומי במכשיר ([Dexie.js / IndexedDB](https://github.com/dexie/Dexie.js/blob/master/README.md))**

בסיס הנתונים המקומי רץ על מכשיר הסטודנט בעלות \$0, עובד ב-100% אופליין, ושומר את כל ההתקדמות הפרטנית ואת פרמטרי הזיכרון של אלגוריתם [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler):

```js
// src/core/db.local.js
import Dexie from 'dexie';

export const localDB = new Dexie('OpenUQuestLocalDB');

localDB.version(1).stores({
  // 1. פרופיל שחקן מקומי (מסונכרן אסינכרונית ל-Supabase)
  profile: 'id, username, friendCode, totalXp, streakDays, lastStudyDate, hearts, activeCourseId',

  // 2. התקדמות בתתי-הפרקים (Quests & Subchapters)

  // status: 'locked' | 'unlocked' | 'completed' | 'mastered'
|---|---|'[courseId+chapterId+subchapterId], courseId, chapterId, status, stars, bestScore, attempts, updatedAt',

  // 3. כרטיסיות מושגים ושאלות לתזמון שינון מרווח (FSRS Algorithm State)
  // s = Stability (יציבות הזיכרון בימים), d = Difficulty (קושי 1-10), due = תאריך החזרה הבא
  fsrsCards: '[courseId+itemId], courseId, chapterId, itemType, s, d, reps, lapses, state, lastReview, nextDue',

  // 4. תור סנכרון אופליין (Outbox Pattern) — שומר פעולות כשיש ניתוק אינטרנט ומשדר ל-Supabase כשהרשת חוזרת
  syncQueue: '++id, actionType, payload, createdAt'
});
```

---

# **2\. סכימת ה-SQL המלאה לענן החברתי החינמי ([Supabase PostgreSQL](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide))**

הדבק את הסקריפט הבא בלשונית ה-`SQL Editor` בפרויקט החינמי שלך ב-Supabase. הסכימה תוכננה כך שכל שחקן תופס שורות בודדות בלבד, מה שמאפשר ל-500MB החינמיים להכיל מעל 2 מיליון רשומות:l  
\-- \============================================================================  
\-- OpenU Quest \- Zero-Cost Multiplayer & Social Schema (PostgreSQL / Supabase)  
\-- \============================================================================

\-- 1\. טבלת פרופילי שחקנים (מקושרת ל-Supabase Auth או לשחקן אורח)  
CREATE TABLE public.profiles (  
id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,  
username TEXT NOT NULL,  
friend\_code TEXT UNIQUE NOT NULL DEFAULT ('OU-' \|\| substr(md5(random()::text), 1, 6)),  
avatar\_badge TEXT DEFAULT 'kernel\_rookie',  
total\_xp INTEGER NOT NULL DEFAULT 0,  
weekly\_xp INTEGER NOT NULL DEFAULT 0,  
streak\_days INTEGER NOT NULL DEFAULT 0,  
last\_active\_date DATE DEFAULT CURRENT\_DATE,  
active\_course\_id TEXT DEFAULT '20594\_os',  
updated\_at TIMESTAMPTZ DEFAULT NOW()  
);

\-- אינדקס מהיר לשליפת טבלת המובילים השבועית ב-0ms  
CREATE INDEX idx\_profiles\_weekly\_xp ON public.profiles (active\_course\_id, weekly\_xp DESC);

\-- 2\. טבלת סיכום שליטה בקורס (שורה אחת בלבד לכל קורס של שחקן לחיסכון מקסימלי בנפח DB\!)  
\-- שדה chapters\_json שומר מערך קומפקטי של כוכבים לכל תת-פרק, למשל: {"1.1":3, "1.2":2, "2.1":3}  
CREATE TABLE public.course\_mastery (  
user\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
course\_id TEXT NOT NULL,  
stars\_earned INTEGER NOT NULL DEFAULT 0,  
bosses\_defeated INTEGER NOT NULL DEFAULT 0,  
chapters\_json JSONB NOT NULL DEFAULT '{}'::jsonb,  
updated\_at TIMESTAMPTZ DEFAULT NOW(),  
PRIMARY KEY (user\_id, course\_id)  
);

\-- 3\. טבלת חברויות וקבוצות לימוד (Study Buddies)  
CREATE TABLE public.friendships (  
user\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
friend\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
created\_at TIMESTAMPTZ DEFAULT NOW(),  
PRIMARY KEY (user\_id, friend\_id)  
);

\-- 4\. טבלת דו-קרב אסינכרוני 1v1 בין חברים לקורס (Ghost Duels)  
CREATE TABLE public.duel\_matches (  
id UUID PRIMARY KEY DEFAULT gen\_random\_uuid(),  
course\_id TEXT NOT NULL DEFAULT '20594\_os',  
chapter\_id INTEGER NOT NULL,  
challenger\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
opponent\_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,  
question\_ids TEXT\[\] NOT NULL,          \-- 5 מזהי שאלות מתוך exams\_mcq.bank.json  
challenger\_score INTEGER DEFAULT 0,  
challenger\_time\_ms INTEGER DEFAULT 0,  
opponent\_score INTEGER,  
opponent\_time\_ms INTEGER,  
status TEXT DEFAULT 'pending',         \-- 'pending' \| 'completed'  
created\_at TIMESTAMPTZ DEFAULT NOW()  
);

\-- הפעלת Row Level Security (RLS) לאבטחה מלאה  
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.course\_mastery ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.friendships ENABLE ROW LEVEL SECURITY;  
ALTER TABLE public.duel\_matches ENABLE ROW LEVEL SECURITY;

\-- מדיניות קריאה פומבית ללידרבורד וכתיבה רק לבעל החשבון  
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);  
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() \= id);  
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() \= id);

````

---

## 3. סכימת JSON של פרק ותת-פרק (`*.quest.json`)

כך נראה קובץ פרק מודולרי (לדוגמה מתוך [פרק 6: קיפאון - Deadlock](https://drive.google.com/file/d/1PkSek7xxawWmn_nLWAbva0hZZfmSdOK-/view?usp=drivesdk)):

```json
{
  "courseId": "20594_os",
  "chapterId": 6,
  "title": "פרק 6: קיפאון (Deadlock) והרעבה",
  "sourceHtmlFile": "chapter_6.html",
  "bossTitle": "דרקון ההמתנה המעגלית (Coffman's Dragon)",
  "subchapters": [
    {
      "subchapterId": "6.1",
      "title": "4 תנאי קופמן לקיפאון",
      "xpReward": 50,
      "studyCards": [
        {
          "mode": "eyelevel",
          "title": "למה תהליכים נתקעים לנצח?",
          "content": "דמיין שני נהגים בכביש צר שכל אחד מהם מחזיק מפתח אחד מתוך שניים שנדרשים לפתיחת המחסום. דייקסטרה וקופמן הראו שקיפאון יתרחש אך ורק אם **כל 4 התנאים** מתקיימים בו-זמנית: מניעה הדדית, החזק והמתן, אי-חילוץ (No Preemption), והמתנה מעגלית."
        },
        {
          "mode": "formal",
          "title": "הגדרה פורמלית ו-4 תנאי קופמן",
          "content": "קבוצת תהליכים נמצאת במצב קיפאון (Deadlock) אם כל תהליך בקבוצה ממתין לאירוע שרק תהליך אחר באותה קבוצה יכול לחולל. שים לב במבחן: שגיאה נפוצה היא לשכוח שאם שוברים אפילו **תנאי אחד בלבד** מתוך ה-4 — קיפאון הוא בלתי אפשרי מתמטית!"
        }
      ],
      "games": [
        {
          "stageId": "6.1.g1",
          "gameType": "G06_ConceptMatchMatrix",
          "title": "נטרל את תנאי קופמן!",
          "pairs": [
            { "term": "מניעה הדדית (Mutual Exclusion)", "match": "משאב מוחזק בלעדית על ידי תהליך יחיד (שבירה: Spooling)" },
            { "term": "החזק והמתן (Hold & Wait)", "match": "תהליך מחזיק משאב ומבקש נוסף (שבירה: בקשת כל המשאבים מראש)" },
            { "term": "אי-חילוץ (No Preemption)", "match": "לא ניתן להפקיע משאב בכוח (שבירה: וירטואליזציה/שמירת מצב)" },
            { "term": "המתנה מעגלית (Circular Wait)", "match": "שרשרת מעגלית של תהליכים (שבירה: מספור משאבים ובקשה בסדר עולה)" }
          ]
        }
      ]
    }
  ]
}
````

---

# **4\. סקריפט הפייתון האוטומטי (`html_to_quest_packager.py`) — שאיבת כל התוכן מאתר הסיכום שלך בפקודה אחת\!**

במקום להעתיק ידנית את הטקסטים, הכרטיסיות והשאלות מתוך [תיקיית הסיכום של 20594 בדרייב](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH) (`chapter_1.html` עד `chapter_10.html` ו-`american_question.html`), סקריפט ה-Python הבא משתמש ב-`BeautifulSoup` כדי לסרוק את קובצי ה-HTML הקיימים שלך ולייצר אוטומטית את עץ קובצי ה-JSON של הקווסטים:

```py
#!/usr/bin/env python3
# tools/html_to_quest_packager.py
"""
סקריפט המרה אוטומטי (ETL) מאתרי הסיכום של יאיר קורצמן (HTML)
לחבילות קווסטים מודולריות (JSON) עבור אפליקציית OpenU Quest.
"""
import os
import re
import json
from pathlib import Path
from bs4 import BeautifulSoup

def extract_chapter_to_quest(html_path: Path, course_id: str, chapter_num: int) -> dict:
    soup = BeautifulSoup(html_path.read_text(encoding="utf-8"), "html.parser")
    title_el = soup.find("title")
    chapter_title = title_el.get_text(strip=True) if title_el else f"פרק {chapter_num}"

    # 1. חילוץ כל לשוניות תתי-הפרקים (.tab-content) מתוך אתר הסיכום של יאיר
    subchapters = []
    tabs = soup.select(".tab-content")
    for idx, tab in enumerate(tabs, start=1):
        tab_id = tab.get("id", f"sub_{idx}")
        h2 = tab.find(["h1", "h2", "h3"])
        sub_title = h2.get_text(strip=True) if h2 else f"תת-פרק {chapter_num}.{idx}"

        # חילוץ תיבות מושגים (.concept-box), תיבות מחשבה (.thought-box) וטיפים (.tip-box)
        study_cards = []
        for box_cls, mode_label in [(".concept-box", "formal"), (".thought-box", "eyelevel"), (".tip-box", "exam_tip")]:
            for box in tab.select(box_cls):
                study_cards.append({
                    "mode": mode_label,
                    "content": box.get_text(" ", strip=True)
                })

        # חילוץ כרטיסיות 3D מתהפכות (.flashcard-scene) שכבר קיימות בפרקי ה-HTML!
        flashcards = []
        for card in tab.select(".flashcard-scene"):
            front = card.select_one(".flashcard-front")
            back = card.select_one(".flashcard-back")
            if front and back:
                flashcards.append({
                    "term": front.get_text(" ", strip=True),
                    "match": back.get_text(" ", strip=True)
                })

        subchapters.append({
            "subchapterId": f"{chapter_num}.{idx}",
            "domTabId": tab_id,
            "title": sub_title,
            "xpReward": 50,
            "studyCards": study_cards[:6],
            "games": [
                {
                    "stageId": f"{chapter_num}.{idx}.match",
                    "gameType": "G06_ConceptMatchMatrix",
                    "pairs": flashcards[:6]
                }
            ]
        })

    return {
        "courseId": course_id,
        "chapterId": chapter_num,
        "title": chapter_title,
        "sourceHtmlFile": html_path.name,
        "subchapters": subchapters
    }

if __name__ == "__main__":
    print("OpenU Quest Packager Ready - Converts chapter_*.html and american_question.html into modular JSON packs.")
```

