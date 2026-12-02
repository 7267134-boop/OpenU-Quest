# **04C — מדריך הרצה ומפרט API למנועי המשחק וחבילות הקווסטים (OpenU Quest 20594\)**

מסמך זה משלים את [04\_קטלוג\_מנועי\_המשחק\_ומסע\_9\_הפרקים\_במערכות\_הפעלה\_20594](https://docs.google.com/document/d/1tTktIM3JlxT7kjGi90Yo5ClGszXRxojnlZyMgPty8Ts/edit) ואת [04B\_תיעוד\_הנדסי\_ומימוש\_מלא\_10\_מנועי\_המשחק\_ו\_9\_עולמות\_20594](https://docs.google.com/document/d/14g6sanreGNi8Io-6prjQZ0wykdbphXlwj4aIkxvuIhc/edit) בתוך [תיקייה 04 ב-Google Drive](https://drive.google.com/drive/folders/1oF0FNoqnhZ8Lt5w11riMUaRdgv8CiVdC).

## **1\. הפעלה מיידית של הסימולטור המשחקי (Web & Android)**

* **קובץ ההרצה העצמאי (SPA)**: [openu\_quest\_20594\_playable.html](https://drive.google.com/file/d/1enWSDmF-KT7ssApgRmEzT7MVJ6Yk02QC/view?usp=drivesdk) — פועל ישירות בכל דפדפן וב-WebView של אנדרואיד ([Capacitor](https://capacitorjs.com/docs/getting-started)) ב-100% Offline ללא תלות בשרת חיצוני.  
* **חבילת הקוד המודולרית המלאה**: [OpenU\_Quest\_04\_Full\_Package.zip](https://drive.google.com/file/d/1SIpr0-BR8TvP4ab8WKnHk3H6FKpwQzMG/view?usp=drivesdk) — כוללת את שלוש התיקיות [games\_engines](https://drive.google.com/drive/folders/14xWcKamocErSWqBM7meBbXEIGznlJxyC), [quests\_20594\_os](https://drive.google.com/drive/folders/1-rVgickIlurPbcrY1E8sPNOI1cDkad1r) ו-[banks\_20594\_os](https://drive.google.com/drive/folders/1kNYvFkz3zxUIWRZQLVMrq38z4BvX56Q-).

## **2\. חוזה הממשק של 10 מנועי המשחק (BaseQuestGame API)**

כל מנוע בתיקיית [games\_engines](https://drive.google.com/drive/folders/14xWcKamocErSWqBM7meBbXEIGznlJxyC) יורש מ-[BaseQuestGame.js](https://drive.google.com/file/d/18qXZbeyQLzqiCYB1YN82cH32rLkNpBKR/view?usp=drivesdk) ונרשם ב-[registry.games.js](https://drive.google.com/file/d/18qev7kpYm1hR_WGHqcOAIElLOr6E8p3F/view?usp=drivesdk):

* **קלט (\`stageConfig\`)**: אובייקט JSON מתוך קובץ ה-\`\*.quest.json\` הרלוונטי בתיקיית [quests\_20594\_os](https://drive.google.com/drive/folders/1-rVgickIlurPbcrY1E8sPNOI1cDkad1r).  
* **אירועי משוב (\`callbacks\`)**:  
  * `onCorrectStep()`: מפעיל צליל סינתיסייזר חיובי (Web Audio API) ומעדכן את מד ההתקדמות בשלב.  
  * `onMistake({ reason })`: מפחית לב אנרגיה אחד, מציג הסבר פדגוגי מיידי על הטעות, ומתזמן את המושג לחזרה באלגוריתם [FSRS](https://github.com/open-spaced-repetition/free-spaced-repetition-scheduler).  
  * `onComplete({ stageId, gameType, stars, xpEarned, mistakes, timeMs })`: שומר את דירוג הכוכבים (1–3) וה-XP ב-[Dexie.js / localStorage](https://github.com/dexie/Dexie.js/blob/master/README.md) ומסנכרן אסינכרונית ל-[Supabase](https://www.digitalapplied.com/blog/supabase-vs-firebase-2026-backend-comparison-guide).

## **3\. חיבור ישיר למאגרי הקורס 20594**

* כל כרטיסיית לימוד בתתי-הפרקים 1.1 עד 9.4 מקושרת ישירות לקובצי הפרקים המקוריים ב-[אתר הסיכום של 20594](https://drive.google.com/drive/folders/1RTh8SyJMJSy-u4TE5mxwvg-lj1Rt7qaH).  
* זירות ה-Speed Blitz (\`G09\`) וקרבות הבוס (\`G10\`) שואבות שאלות מתוך [exams\_mcq.bank.json](https://drive.google.com/file/d/16JWKBmkPodHdFsJq_3ieNCOj5zu17GNK/view?usp=drivesdk) (116 שאלות אמריקאיות מנומקות).  
* מאמן ה-FSRS ומשחקי ה-Concept Match (\`G06\`) שואבים מושגים מתוך [flashcards.deck.json](https://drive.google.com/file/d/1HcscClvxPLjsR6GrT2Nx7Yrcw6frPPt_/view?usp=drivesdk) (72 כרטיסיות ליבה).