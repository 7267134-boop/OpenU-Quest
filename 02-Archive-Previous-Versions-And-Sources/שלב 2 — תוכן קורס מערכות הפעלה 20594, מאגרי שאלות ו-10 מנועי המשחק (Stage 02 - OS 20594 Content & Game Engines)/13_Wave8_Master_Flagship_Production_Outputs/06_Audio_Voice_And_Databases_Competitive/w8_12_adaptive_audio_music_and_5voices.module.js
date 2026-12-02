/**
 * OpenU Quest Wave 8 — 10x Upgraded 48-Voice Character, Gender, Age & Location Audio Studio
 *
 * File: w8_12_adaptive_audio_music_and_5voices.module.js
 * Namespace: window.OpenU.Wave8.AudioVoiceAndMusic (also aliased to window.OpenU.Wave8.VoicesStudio48)
 * Features:
 *   - 48 distinct voice profiles (Avital young female, Maayan young girl, Yair young male,
 *     Dino cute bouncy croc/baby, Prof. Yossi deep older male + 15 emotional variants +
 *     12 gender x age archetypes + 16 location NPCs).
 *   - Smart Hebrew Web Speech API gender & age router + per-gender system voice override.
 *   - Real-time 3-Formant Vocal Tract DSP (F1/F2/F3 scaled by vocal tract length) +
 *     10 Acoustic Location Environments (procedural ConvolverNode reverb + 3-band EQ).
 *   - Zero external audio dependencies, OWASP-clean (0 eval, 0 new Function), deterministic cleanup().
 */
(function(globalScope) {
  "use strict";

  var VERSION = "8.1.0";
  var AGENT_ID = "agent_12";

  var DATA = {"schemaVersion":"8.1.0-48-voices-studio","bundleId":"w8_12_48_voices_presets_and_locations","agentId":"agent_12_upgraded_48_voices","namespace":"window.OpenU.Wave8.AudioVoiceAndMusic","totalVoices":48,"totalLocations":10,"voices":[{"id":"avital","baseCharacter":"avital","nameHe":"אביטל","roleHe":"מסבירה ראשית — קול בת צעירה, חם, צלול ונעים","category":"core_cast","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.22,"ttsRate":1.01,"formantF0":232,"tractScale":1.15,"vibratoHz":5.2,"vibratoDepth":3.0,"waveType":"sine","vocalEffect":"clean","chimeMidi":[72,76,79],"sampleLine":"היי, אני אביטל! בואו נבין יחד בצורה הכי ברורה ונעימה איך מערכת ההפעלה מנהלת את המחשב שלנו."},{"id":"maayan","baseCharacter":"maayan","nameHe":"מעיין","roleHe":"מלוות האנימציות והסימולציות — קול ילדה קטנה, שובבה וסקרנית","category":"core_cast","gender":"female","genderHe":"נקבה","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.62,"ttsRate":1.13,"formantF0":348,"tractScale":1.32,"vibratoHz":6.4,"vibratoDepth":5.5,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[79,84,88,91],"sampleLine":"וואו, תראו את זה! אני מעיין! תלחצו כאן על האנימציה ותראו איך המעבד קופץ בין התהליכונים בשנייה!"},{"id":"yair","baseCharacter":"yair","nameHe":"יאיר","roleHe":"מדריך פרקטי — קול בן צעיר, ברור, אנרגטי וחד","category":"core_cast","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":0.92,"ttsRate":1.05,"formantF0":134,"tractScale":0.96,"vibratoHz":4.4,"vibratoDepth":2.2,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[57,62,64],"sampleLine":"אהלן, אני יאיר. בואו נחדד את הנקודה של אביטל ונראה בדיוק איך זה עובד בקוד ובשאלות המבחן."},{"id":"dino","baseCharacter":"dino","nameHe":"דינו","roleHe":"דינוזאור/תנין חמוד — קול תינוקי-שובב וקופצני לשאלות קלילות","category":"core_cast","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"baby_croc","ageHe":"תינוקי / תנין שובב","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":1.48,"ttsRate":1.18,"formantF0":265,"tractScale":1.24,"vibratoHz":9.5,"vibratoDepth":14.0,"waveType":"sawtooth","vocalEffect":"croc_bouncy","chimeMidi":[67,72,76,79],"sampleLine":"היי היי! אני דינו התנין הקופצני! מוכנים לשאלה קלילה וכיפית שתינעל לכם בראש כמו קסם?"},{"id":"yossi","baseCharacter":"yossi","nameHe":"פרופ' יוסי","roleHe":"מרצה בכיר למבחנים — קול גבר מבוגר, עמוק, איטי וסמכותי","category":"core_cast","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":0.64,"ttsRate":0.86,"formantF0":86,"tractScale":0.78,"vibratoHz":3.6,"vibratoDepth":2.8,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[45,52,57],"sampleLine":"שלום לכולם, כאן פרופסור יוסי. בבחינה יש להקפיד על הגדרה מדויקת של מצב המערכת ושמירת האוגרים."},{"id":"avital_excited","baseCharacter":"avital","nameHe":"אביטל (נלהבת)","roleHe":"אביטל חוגגת הצלחה וגילוי חדש","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.3,"ttsRate":1.08,"formantF0":248,"tractScale":1.18,"vibratoHz":5.8,"vibratoDepth":4.0,"waveType":"sine","vocalEffect":"sparkly","chimeMidi":[74,78,81,86],"sampleLine":"כל הכבוד! פיצחת את זה לחלוטין, איזו קפיצה מדהימה בהבנה!"},{"id":"avital_calm_review","baseCharacter":"avital","nameHe":"אביטל (חזרה רגועה)","roleHe":"אביטל בסיכום רגוע לפני מבחן","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":1.16,"ttsRate":0.94,"formantF0":220,"tractScale":1.13,"vibratoHz":4.5,"vibratoDepth":2.0,"waveType":"sine","vocalEffect":"clean","chimeMidi":[69,72,76],"sampleLine":"בואו ניקח נשימה ונעבור בנחת על שלושת כללי המפתח של הפרק הזה."},{"id":"avital_curious","baseCharacter":"avital","nameHe":"אביטל (שואלת)","roleHe":"אביטל מציגה שאלת מחשבה ליאיר","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.26,"ttsRate":1.02,"formantF0":238,"tractScale":1.16,"vibratoHz":5.4,"vibratoDepth":3.5,"waveType":"sine","vocalEffect":"clean","chimeMidi":[72,76,81],"sampleLine":"רגע יאיר, מה יקרה אם שני תהליכונים ינסו לכתוב לאותו משתנה בדיוק באותו רגע?"},{"id":"maayan_giggle","baseCharacter":"maayan","nameHe":"מעיין (צוחקת ושובבה)","roleHe":"מעיין מגיבה בהפתעה משעשעת בסימולציה","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.72,"ttsRate":1.2,"formantF0":368,"tractScale":1.36,"vibratoHz":7.2,"vibratoDepth":6.5,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[81,86,91,93],"sampleLine":"היהי! תראו איך הבלון של הזיכרון התנפח פתאום ודחף את הדפים החוצה!"},{"id":"maayan_eureka","baseCharacter":"maayan","nameHe":"מעיין (אאוריקה!)","roleHe":"מעיין מגלה תובנה חכמה בסרטון אנימציה","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.66,"ttsRate":1.16,"formantF0":355,"tractScale":1.34,"vibratoHz":6.8,"vibratoDepth":5.8,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[79,83,88,91],"sampleLine":"יש! הבנתי למה שמים מטמון קטן ומהיר ליד המעבד — כדי שלא נצטרך לרוץ רחוק כל פעם!"},{"id":"maayan_whisper_clue","baseCharacter":"maayan","nameHe":"מעיין (רמז סודי)","roleHe":"מעיין לוחשת רמז חמוד ליד הסימולציה","category":"emotional_variant","gender":"female","genderHe":"נקבה","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"directory_forest","ttsLang":"he-IL","ttsPitch":1.54,"ttsRate":1.04,"formantF0":330,"tractScale":1.3,"vibratoHz":5.5,"vibratoDepth":4.0,"waveType":"sine","vocalEffect":"clean","chimeMidi":[76,79,84],"sampleLine":"פססט, סוד קטן ממני: תסתכלו על החץ הירוק בפינה, הוא מגלה מי ייכנס ראשון למעבד."},{"id":"yair_coder","baseCharacter":"yair","nameHe":"יאיר (מצב קוד)","roleHe":"יאיר מסביר שורות קוד C ו-xv6 בקצב חד","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":0.9,"ttsRate":1.08,"formantF0":130,"tractScale":0.95,"vibratoHz":4.2,"vibratoDepth":2.0,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[55,60,64],"sampleLine":"שים לב לשורה של fork: האב מקבל את המזהה של הבן, והבן מקבל בדיוק אפס."},{"id":"yair_exam_alert","baseCharacter":"yair","nameHe":"יאיר (אזהרת מוקש)","roleHe":"יאיר מזהיר מטעות נפוצה בבחינה","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":0.95,"ttsRate":1.02,"formantF0":140,"tractScale":0.97,"vibratoHz":4.8,"vibratoDepth":3.0,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[60,63,67],"sampleLine":"עצור רגע! זה בדיוק המוקש שבו רוב הסטודנטים נופלים — אל תשכח לספור גם את הגישה לנתון עצמו."},{"id":"yair_victory","baseCharacter":"yair","nameHe":"יאיר (חגיגת סיום)","roleHe":"יאיר מריע בסיום תת-פרק או משחק","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":0.98,"ttsRate":1.1,"formantF0":146,"tractScale":0.99,"vibratoHz":5.0,"vibratoDepth":3.2,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[60,64,67,72],"sampleLine":"אלוף! סגרת את השלב הזה נקי, בוא נטפס לקומה הבאה במפה!"},{"id":"dino_baby_playful","baseCharacter":"dino","nameHe":"דינו (תינוקי מתוק)","roleHe":"דינו בקול תינוקי חמוד וקופצני במיוחד","category":"emotional_variant","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"baby_croc","ageHe":"תינוקי / תנין שובב","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.65,"ttsRate":1.22,"formantF0":295,"tractScale":1.29,"vibratoHz":10.5,"vibratoDepth":16.0,"waveType":"triangle","vocalEffect":"croc_bouncy","chimeMidi":[72,76,79,84],"sampleLine":"יאיי יאיי! תשובה נכונה! דינו כל כך שמח שבא לו לקפוץ מעל כל הטבלה!"},{"id":"dino_croc_growl","baseCharacter":"dino","nameHe":"דינו (תנין שובב)","roleHe":"דינו בקול תנין קרטוני מצחיק כשיש טעות קטנה","category":"emotional_variant","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"baby_croc","ageHe":"תינוקי / תנין שובב","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":1.34,"ttsRate":1.12,"formantF0":225,"tractScale":1.18,"vibratoHz":11.5,"vibratoDepth":18.0,"waveType":"sawtooth","vocalEffect":"croc_bouncy","chimeMidi":[62,65,69],"sampleLine":"אופסי-גראור! כמעט תפסת את זה, בוא נתקן יחד ונטרוף את השאלה הבאה!"},{"id":"dino_detective","baseCharacter":"dino","nameHe":"דינו (בלש הזיכרון)","roleHe":"דינו נותן משפט עוגן קצר לזיכרון","category":"emotional_variant","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"baby_croc","ageHe":"תינוקי / תנין שובב","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.44,"ttsRate":1.1,"formantF0":255,"tractScale":1.22,"vibratoHz":8.2,"vibratoDepth":11.0,"waveType":"triangle","vocalEffect":"croc_bouncy","chimeMidi":[65,69,72,77],"sampleLine":"טיפ הזיכרון של דינו: קישור קשיח חולק את אותו מספר צומת, קישור סמלי שומר רק את הנתיב!"},{"id":"yossi_strict_exam","baseCharacter":"yossi","nameHe":"פרופ' יוסי (בחינה רשמית)","roleHe":"פרופ' יוסי בקול עמוק ורציני במיוחד לשאלות קשות","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":0.58,"ttsRate":0.82,"formantF0":80,"tractScale":0.75,"vibratoHz":3.2,"vibratoDepth":2.5,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[43,50,55],"sampleLine":"שימו לב היטב להוכחה: מצב בטוח באלגוריתם הבנקאי מחייב קיום סדרת הרצה בטוחה אחת לפחות."},{"id":"yossi_proud","baseCharacter":"yossi","nameHe":"פרופ' יוסי (מרוצה ומחייך)","roleHe":"פרופ' יוסי מחמיא לסטודנט על תשובה מצוינת","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":0.7,"ttsRate":0.9,"formantF0":94,"tractScale":0.81,"vibratoHz":4.0,"vibratoDepth":2.8,"waveType":"triangle","vocalEffect":"deep_warm","chimeMidi":[48,52,55,60],"sampleLine":"מרשים מאוד! נימוק מדויק, מסודר וראוי למלוא הנקודות בבחינה."},{"id":"yossi_storyteller","baseCharacter":"yossi","nameHe":"פרופ' יוסי (היסטוריית המחשוב)","roleHe":"פרופ' יוסי מספר בחום על ארבעת דורות המחשבים","category":"emotional_variant","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"motherboard_hall","ttsLang":"he-IL","ttsPitch":0.66,"ttsRate":0.87,"formantF0":89,"tractScale":0.79,"vibratoHz":3.8,"vibratoDepth":3.0,"waveType":"triangle","vocalEffect":"deep_warm","chimeMidi":[47,50,54],"sampleLine":"בימי שפופרות הריק הראשונות, מתכנתים הכניסו כרטיסים מנוקבים וחיכו שעות לתוצאה."},{"id":"arch_girl_child","baseCharacter":"arch_girl_child","nameHe":"ילדה קטנה (בת 7)","roleHe":"קול ילדה צוהל ובהיר מאוד","category":"gender_age_archetype","gender":"female","genderHe":"נקבה","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.68,"ttsRate":1.15,"formantF0":360,"tractScale":1.34,"vibratoHz":6.5,"vibratoDepth":5.0,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[81,85,88],"sampleLine":"שלום! איזה כיף ללמוד מדעי המחשב עם צבעים ואנימציות!"},{"id":"arch_boy_child","baseCharacter":"arch_boy_child","nameHe":"ילד קטן (בן 8)","roleHe":"קול ילד נמרץ וסקרן","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"child","ageHe":"ילד/ילדה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.46,"ttsRate":1.14,"formantF0":305,"tractScale":1.24,"vibratoHz":6.0,"vibratoDepth":4.5,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[76,80,83],"sampleLine":"היי! תראו כמה מהר הרובוט שלנו מסדר את הבלוקים בדיסק!"},{"id":"arch_teen_girl","baseCharacter":"arch_teen_girl","nameHe":"נערה צעירה (בת 16)","roleHe":"קול נערה חד, מודרני ואנרגטי","category":"gender_age_archetype","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":1.32,"ttsRate":1.08,"formantF0":252,"tractScale":1.19,"vibratoHz":5.5,"vibratoDepth":3.2,"waveType":"sine","vocalEffect":"clean","chimeMidi":[74,77,81],"sampleLine":"לגמרי הבנתי את ההבדל בין תהליכון משתמש לתהליכון גרעין, זה ממש פשוט!"},{"id":"arch_teen_boy","baseCharacter":"arch_teen_boy","nameHe":"נער צעיר (בן 17)","roleHe":"קול נער קליל ומהיר","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":1.04,"ttsRate":1.09,"formantF0":158,"tractScale":1.02,"vibratoHz":4.8,"vibratoDepth":2.5,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[62,65,69],"sampleLine":"יאללה, בואו נשבור את השיא במשחק התזמון ונעלה לליגת הזהב!"},{"id":"arch_young_woman","baseCharacter":"arch_young_woman","nameHe":"אישה צעירה (בת 24)","roleHe":"קול נשי צעיר, רהוט וחברותי","category":"gender_age_archetype","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.2,"ttsRate":1.02,"formantF0":228,"tractScale":1.14,"vibratoHz":5.0,"vibratoDepth":2.8,"waveType":"sine","vocalEffect":"clean","chimeMidi":[71,75,78],"sampleLine":"אני סטודנטית למדעי המחשב באוניברסיטה הפתוחה, ובואו נתרגל יחד."},{"id":"arch_young_man","baseCharacter":"arch_young_man","nameHe":"גבר צעיר (בן 25)","roleHe":"קול גברי צעיר, יציב ובטוח","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":0.9,"ttsRate":1.03,"formantF0":130,"tractScale":0.95,"vibratoHz":4.3,"vibratoDepth":2.2,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[57,61,64],"sampleLine":"בואו נפתור עכשיו שאלת מבחן שלמה צעד אחרי צעד בלי לדלג על כלום."},{"id":"arch_adult_woman","baseCharacter":"arch_adult_woman","nameHe":"אישה בוגרת (מרצה)","roleHe":"קול נשי בוגר, סמכותי ומדויק","category":"gender_age_archetype","gender":"female","genderHe":"נקבה","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":1.06,"ttsRate":0.96,"formantF0":196,"tractScale":1.08,"vibratoHz":4.4,"vibratoDepth":2.4,"waveType":"sine","vocalEffect":"clean","chimeMidi":[67,71,74],"sampleLine":"כעת ננתח את המורכבות של טבלת הדפים הרב-רמתית ואת השפעת המטמון."},{"id":"arch_adult_man","baseCharacter":"arch_adult_man","nameHe":"גבר בוגר (מהנדס בכיר)","roleHe":"קול גברי בוגר, רגוע ורציני","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"motherboard_hall","ttsLang":"he-IL","ttsPitch":0.8,"ttsRate":0.95,"formantF0":112,"tractScale":0.89,"vibratoHz":4.0,"vibratoDepth":2.4,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[52,57,60],"sampleLine":"במערכות ייצור אמיתיות, ניהול זיכרון חכם חוסך מיליוני פסיקות דף בשנייה."},{"id":"arch_senior_woman","baseCharacter":"arch_senior_woman","nameHe":"אישה מבוגרת (סבתא חכמה)","roleHe":"קול נשי מבוגר, רך, חמים ומחבק","category":"gender_age_archetype","gender":"female","genderHe":"נקבה","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"directory_forest","ttsLang":"he-IL","ttsPitch":0.96,"ttsRate":0.88,"formantF0":178,"tractScale":1.02,"vibratoHz":4.2,"vibratoDepth":3.2,"waveType":"sine","vocalEffect":"clean","chimeMidi":[64,67,71],"sampleLine":"סבלנות חמודים, כל מערכת גדולה בנויה מצעדים קטנים וברורים."},{"id":"arch_senior_man","baseCharacter":"arch_senior_man","nameHe":"גבר מבוגר (סבא / חוקר ותיק)","roleHe":"קול גברי מבוגר מאוד, עמוק ומהדהד","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"banker_vault","ttsLang":"he-IL","ttsPitch":0.6,"ttsRate":0.83,"formantF0":82,"tractScale":0.76,"vibratoHz":3.4,"vibratoDepth":3.0,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[43,48,52],"sampleLine":"זכרו את הכלל העתיק של דייקסטרה: לעולם אל תקצו משאב שמסכן את הבטיחות."},{"id":"arch_baby_cartoon","baseCharacter":"arch_baby_cartoon","nameHe":"קול תינוקי-קרטוני","roleHe":"קול שובב, גבוה ומקפץ לדמויות משנה חמודות","category":"gender_age_archetype","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"baby_croc","ageHe":"תינוקי / תנין שובב","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.76,"ttsRate":1.24,"formantF0":385,"tractScale":1.38,"vibratoHz":11.0,"vibratoDepth":15.0,"waveType":"triangle","vocalEffect":"croc_bouncy","chimeMidi":[83,86,90],"sampleLine":"ביפ-בופ! מצאתי ביט פנוי בזיכרון, איזה כיף!"},{"id":"arch_exam_narrator","baseCharacter":"arch_exam_narrator","nameHe":"קריין בחינות רשמי","roleHe":"קול קריינות נקי, יבש וברור להקראת שאלונים","category":"gender_age_archetype","gender":"male","genderHe":"זכר","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":0.86,"ttsRate":0.94,"formantF0":118,"tractScale":0.91,"vibratoHz":3.5,"vibratoDepth":1.5,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[55,62,67],"sampleLine":"שאלה מספר אחת: נתונה מערכת מחשב עם טבלת דפים דו-רמתית ושיעור פגיעה של תשעים אחוז."},{"id":"npc_ch01_gatekeeper","baseCharacter":"npc_ch01_gatekeeper","nameHe":"שומר שער לוח האם (פרק 1)","roleHe":"גבר בוגר בהיכל החומרה והפסיקות","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"motherboard_hall","ttsLang":"he-IL","ttsPitch":0.78,"ttsRate":0.94,"formantF0":108,"tractScale":0.87,"vibratoHz":3.9,"vibratoDepth":2.5,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[50,57,62],"sampleLine":"עצור! מעבר למצב גרעין מותר אך ורק דרך הוראת TRAP חוקית!"},{"id":"npc_ch02_dispatcher","baseCharacter":"npc_ch02_dispatcher","nameHe":"בקרית שיגור התהליכונים (פרק 2)","roleHe":"אישה צעירה ומהירה בתחנת התזמון","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":1.28,"ttsRate":1.12,"formantF0":242,"tractScale":1.17,"vibratoHz":5.5,"vibratoDepth":3.0,"waveType":"sine","vocalEffect":"clean","chimeMidi":[74,79,83],"sampleLine":"תהליכון שלוש נכנס לליבה אפס, קוונטום הזמן מתחיל לרוץ עכשיו!"},{"id":"npc_ch03_architect","baseCharacter":"npc_ch03_architect","nameHe":"אדריכלית מגדלי הזיכרון (פרק 3)","roleHe":"אישה בוגרת וצלולה בעיר הדפים","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"memory_tower","ttsLang":"he-IL","ttsPitch":1.1,"ttsRate":0.98,"formantF0":206,"tractScale":1.1,"vibratoHz":4.8,"vibratoDepth":2.6,"waveType":"sine","vocalEffect":"clean","chimeMidi":[69,74,78],"sampleLine":"ברוכים הבאים למגדלי הזיכרון: הכתובת הווירטואלית תורגמה מיד בזכות פגיעה במטמון."},{"id":"npc_ch04_ranger","baseCharacter":"npc_ch04_ranger","nameHe":"שומרת יער הקבצים (פרק 4)","roleHe":"אישה צעירה וחמה ביער הספריות","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"directory_forest","ttsLang":"he-IL","ttsPitch":1.18,"ttsRate":0.99,"formantF0":224,"tractScale":1.14,"vibratoHz":5.0,"vibratoDepth":2.8,"waveType":"sine","vocalEffect":"clean","chimeMidi":[71,76,79],"sampleLine":"כל עץ ביער הקבצים מתחיל בצומת שורש ומוביל אל הבלוקים של המידע."},{"id":"npc_ch05_mechanic","baseCharacter":"npc_ch05_mechanic","nameHe":"טכנאי מפעל הדיסקים (פרק 5)","roleHe":"גבר צעיר ונמרץ בחדר הזרועות וה-RAID","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"threads_station","ttsLang":"he-IL","ttsPitch":0.94,"ttsRate":1.06,"formantF0":138,"tractScale":0.97,"vibratoHz":4.5,"vibratoDepth":2.4,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[59,64,67],"sampleLine":"בקר ה-DMA מעביר את הבלוק ישירות לזיכרון בלי להפריע למעבד אפילו לרגע!"},{"id":"npc_ch06_banker","baseCharacter":"npc_ch06_banker","nameHe":"הבנקאי הזקן בכספת (פרק 6)","roleHe":"גבר מבוגר ועמוק בכספת המשאבים","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"banker_vault","ttsLang":"he-IL","ttsPitch":0.62,"ttsRate":0.85,"formantF0":84,"tractScale":0.77,"vibratoHz":3.5,"vibratoDepth":2.9,"waveType":"sawtooth","vocalEffect":"deep_warm","chimeMidi":[44,51,56],"sampleLine":"לפני שאאשר את ההלוואה, נבדוק אם נשארה לנו סדרה בטוחה ללא קיפאון."},{"id":"npc_ch07_pilot","baseCharacter":"npc_ch07_pilot","nameHe":"טייסת ענן ההיפרווייזור (פרק 7)","roleHe":"אישה צעירה ואוורירית במרחב הענן","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"hypervisor_cloud","ttsLang":"he-IL","ttsPitch":1.24,"ttsRate":1.04,"formantF0":236,"tractScale":1.16,"vibratoHz":5.3,"vibratoDepth":3.1,"waveType":"sine","vocalEffect":"sparkly","chimeMidi":[73,77,80],"sampleLine":"שלוש מכונות וירטואליות ממריאות עכשיו על חומרה אחת בבידוד מלא!"},{"id":"npc_ch08_commander","baseCharacter":"npc_ch08_commander","nameHe":"מפקד 4 הליבות (פרק 8)","roleHe":"גבר בוגר וחד בקומפלקס MESI","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":0.82,"ttsRate":1.02,"formantF0":115,"tractScale":0.9,"vibratoHz":4.2,"vibratoDepth":2.2,"waveType":"sawtooth","vocalEffect":"clean","chimeMidi":[53,58,62],"sampleLine":"ליבה אפס כותבת לקו משותף — שדרו מיד אות פסילה לשאר הליבות!"},{"id":"npc_ch09_guardian","baseCharacter":"npc_ch09_guardian","nameHe":"מפקדת מבצר ההגנה (פרק 9)","roleHe":"אישה בוגרת ונחושה בטבעות האבטחה","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"banker_vault","ttsLang":"he-IL","ttsPitch":1.04,"ttsRate":0.97,"formantF0":192,"tractScale":1.07,"vibratoHz":4.3,"vibratoDepth":2.3,"waveType":"sine","vocalEffect":"clean","chimeMidi":[66,70,73],"sampleLine":"גישה מאושרת רק לפי עקרון ההרשאה המינימלית ורשימת היכולות החתומה."},{"id":"npc_ch10_captain","baseCharacter":"npc_ch10_captain","nameHe":"רב החובל בנמל המכולות (פרק 10)","roleHe":"גבר מבוגר וחמים בנמל Docker ו-xv6","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"directory_forest","ttsLang":"he-IL","ttsPitch":0.68,"ttsRate":0.89,"formantF0":91,"tractScale":0.8,"vibratoHz":3.8,"vibratoDepth":3.1,"waveType":"triangle","vocalEffect":"deep_warm","chimeMidi":[46,53,58],"sampleLine":"כל מכולה מבודדת במרחב השמות שלה, והפלגנו בהצלחה עד פסגת הקורס!"},{"id":"npc_kernel_robot","baseCharacter":"npc_kernel_robot","nameHe":"רובוט הקרנל","roleHe":"קול רובוטי ידידותי וצלול לעזרה מהירה","category":"location_npc","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"lab_crystal","ttsLang":"he-IL","ttsPitch":1.15,"ttsRate":1.05,"formantF0":180,"tractScale":1.05,"vibratoHz":18.0,"vibratoDepth":20.0,"waveType":"square","vocalEffect":"robotic","chimeMidi":[64,71,76],"sampleLine":"מערכות תקינות. כל התהליכונים מסונכרנים ומוכנים להרצה."},{"id":"npc_glitch_boss","baseCharacter":"npc_glitch_boss","nameHe":"בוס ה-Glitch (זירת בוס)","roleHe":"קול עמוק ודרמטי לאתגרי סיום הפרק","category":"location_npc","gender":"creature","genderHe":"תנין / דמות מיוחדת","ageGroup":"senior","ageHe":"מבוגר/מבוגרת","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":0.56,"ttsRate":0.88,"formantF0":74,"tractScale":0.72,"vibratoHz":14.0,"vibratoDepth":22.0,"waveType":"sawtooth","vocalEffect":"echo_boss","chimeMidi":[40,46,52],"sampleLine":"נראה אם תצליח למנוע קיפאון לפני שזמן הקוונטום נגמר!"},{"id":"npc_league_announcer","baseCharacter":"npc_league_announcer","nameHe":"שדרן הליגה התחרותית","roleHe":"גבר צעיר ונלהב להכרזת שיאים ומדליות","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"boss_arcade_arena","ttsLang":"he-IL","ttsPitch":1.0,"ttsRate":1.14,"formantF0":150,"tractScale":1.0,"vibratoHz":5.2,"vibratoDepth":3.5,"waveType":"triangle","vocalEffect":"sparkly","chimeMidi":[62,67,71,74],"sampleLine":"שיא חדש בזירה! קפצת למקום הראשון בליגה השבועית!"},{"id":"npc_quiz_host","baseCharacter":"npc_quiz_host","nameHe":"מנחת זירת השאלות","roleHe":"אישה צעירה ומעודדת בשלב התרגול","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"exam_hall_quiet","ttsLang":"he-IL","ttsPitch":1.24,"ttsRate":1.05,"formantF0":235,"tractScale":1.16,"vibratoHz":5.1,"vibratoDepth":2.9,"waveType":"sine","vocalEffect":"clean","chimeMidi":[72,77,81],"sampleLine":"שאלה מצוינת לפניך — קח רגע לחשוב ובחר את התשובה המדויקת ביותר."},{"id":"npc_math_mentor","baseCharacter":"npc_math_mentor","nameHe":"יועצת מתמטיקה (לינארית ואינפי)","roleHe":"אישה בוגרת ובהירה לקורסי המתמטיקה","category":"location_npc","gender":"female","genderHe":"נקבה","ageGroup":"adult","ageHe":"בוגר/בוגרת","defaultLocation":"classroom_warm","ttsLang":"he-IL","ttsPitch":1.08,"ttsRate":0.95,"formantF0":202,"tractScale":1.09,"vibratoHz":4.6,"vibratoDepth":2.5,"waveType":"sine","vocalEffect":"clean","chimeMidi":[68,72,75],"sampleLine":"כדי להוכיח התכנסות או אי-תלות לינארית, נבדוק את תנאי המשפט צעד אחר צעד."},{"id":"npc_cyber_expert","baseCharacter":"npc_cyber_expert","nameHe":"מומחה אבטחת סייבר (20940)","roleHe":"גבר צעיר וחד לקורס אבטחת המרחב המקוון","category":"location_npc","gender":"male","genderHe":"זכר","ageGroup":"young","ageHe":"צעיר/צעירה","defaultLocation":"motherboard_hall","ttsLang":"he-IL","ttsPitch":0.88,"ttsRate":1.04,"formantF0":126,"tractScale":0.93,"vibratoHz":4.2,"vibratoDepth":2.2,"waveType":"triangle","vocalEffect":"clean","chimeMidi":[55,60,63],"sampleLine":"זיהינו ניסיון הסלמת הרשאות — בוא נחסום את הפגיעות ונאמת את החתימה."}],"locations":{"classroom_warm":{"id":"classroom_warm","nameHe":"כיתת לימוד חמה וברורה","chapterHint":"כללי","reverbSec":0.35,"reverbWet":0.1,"lowGainDb":1.5,"midGainDb":2.0,"highGainDb":1.0,"lowpassHz":9500},"lab_crystal":{"id":"lab_crystal","nameHe":"מעבדת סימולציות צלולה (מעיין)","chapterHint":"סימולציות ואנימציות","reverbSec":0.45,"reverbWet":0.14,"lowGainDb":0.0,"midGainDb":2.5,"highGainDb":3.0,"lowpassHz":12000},"motherboard_hall":{"id":"motherboard_hall","nameHe":"היכל לוח האם והנחושת (פרק 1)","chapterHint":"פרק 1","reverbSec":0.85,"reverbWet":0.22,"lowGainDb":2.0,"midGainDb":1.0,"highGainDb":2.5,"lowpassHz":10000},"threads_station":{"id":"threads_station","nameHe":"תחנת שיגור תהליכונים (פרק 2)","chapterHint":"פרק 2","reverbSec":0.65,"reverbWet":0.18,"lowGainDb":1.0,"midGainDb":2.2,"highGainDb":2.0,"lowpassHz":11000},"memory_tower":{"id":"memory_tower","nameHe":"מגדלי הזיכרון והדפים (פרק 3)","chapterHint":"פרק 3","reverbSec":1.2,"reverbWet":0.28,"lowGainDb":-1.0,"midGainDb":1.5,"highGainDb":3.5,"lowpassHz":12500},"directory_forest":{"id":"directory_forest","nameHe":"יער עצי הספריות (פרק 4)","chapterHint":"פרק 4","reverbSec":0.9,"reverbWet":0.2,"lowGainDb":2.0,"midGainDb":1.5,"highGainDb":0.5,"lowpassHz":8500},"banker_vault":{"id":"banker_vault","nameHe":"כספת הבנקאי (פרק 6)","chapterHint":"פרק 6","reverbSec":1.55,"reverbWet":0.34,"lowGainDb":4.0,"midGainDb":0.5,"highGainDb":-1.5,"lowpassHz":7200},"hypervisor_cloud":{"id":"hypervisor_cloud","nameHe":"ענן ההיפרווייזור (פרק 7)","chapterHint":"פרק 7","reverbSec":1.45,"reverbWet":0.32,"lowGainDb":-1.5,"midGainDb":1.0,"highGainDb":4.0,"lowpassHz":13000},"boss_arcade_arena":{"id":"boss_arcade_arena","nameHe":"זירת משחקי הבוס והליגה","chapterHint":"משחקים ותחרויות","reverbSec":0.7,"reverbWet":0.2,"lowGainDb":3.5,"midGainDb":2.5,"highGainDb":2.5,"lowpassHz":11500},"exam_hall_quiet":{"id":"exam_hall_quiet","nameHe":"אולם בחינות שקט וממוקד","chapterHint":"מסך שאלות ומבחנים","reverbSec":0.25,"reverbWet":0.06,"lowGainDb":1.0,"midGainDb":3.0,"highGainDb":1.0,"lowpassHz":9000}},"scenes":{"map_ambient":{"id":"map_ambient","labelHe":"מפת הטיפוס","bpm":74,"rootMidi":60,"chords":[[0,4,7,11],[5,9,12,16],[7,11,14,17],[0,4,7,11]]},"dialogue_lofi":{"id":"dialogue_lofi","labelHe":"זרם השיחה","bpm":84,"rootMidi":57,"chords":[[0,3,7,10],[5,8,12,15],[7,10,14,17],[0,3,7,10]]},"maayan_playful":{"id":"maayan_playful","labelHe":"מעבדת מעיין","bpm":108,"rootMidi":64,"chords":[[0,4,7],[5,9,12],[7,11,14],[0,4,7]]},"questions_focus":{"id":"questions_focus","labelHe":"זירת השאלות","bpm":96,"rootMidi":55,"chords":[[0,3,7],[8,12,15],[5,8,12],[7,10,14]]},"games_arcade":{"id":"games_arcade","labelHe":"זירת המשחקים","bpm":128,"rootMidi":62,"chords":[[0,4,7],[5,9,12],[7,11,14],[9,12,16]]},"victory_league":{"id":"victory_league","labelHe":"ניצחון וליגה","bpm":116,"rootMidi":65,"chords":[[0,4,7,12],[7,11,14,19],[9,12,16,21],[0,4,7,12]]}},"sfxCatalog":{"button_3d_press":{"freq":340,"endFreq":520,"dur":0.065,"wave":"sine"},"dialogue_pop":{"freq":440,"endFreq":660,"dur":0.08,"wave":"triangle"},"correct_answer":{"freq":523.25,"endFreq":783.99,"dur":0.16,"wave":"triangle"},"wrong_answer":{"freq":240,"endFreq":170,"dur":0.18,"wave":"sawtooth"},"tlb_hit":{"freq":880,"endFreq":1320,"dur":0.09,"wave":"sine"},"page_fault":{"freq":160,"endFreq":75,"dur":0.24,"wave":"sawtooth"},"level_up":{"freq":587.33,"endFreq":1174.66,"dur":0.25,"wave":"triangle"}}};

  var VOICES_BY_ID = {};
  for (var vi = 0; vi < DATA.voices.length; vi++) {
    VOICES_BY_ID[DATA.voices[vi].id] = DATA.voices[vi];
  }

  /* Backward-compatible 5 core cast map */
  var CHARACTER_VOICES = {
    avital: VOICES_BY_ID.avital,
    yair: VOICES_BY_ID.yair,
    maayan: VOICES_BY_ID.maayan,
    dino: VOICES_BY_ID.dino,
    yossi: VOICES_BY_ID.yossi
  };

  /* Hebrew vowel formant base frequencies (Hz) for adult male vocal tract (scale=1.0) */
  var BASE_VOWELS = {
    a: [730, 1090, 2440],
    e: [530, 1840, 2480],
    i: [270, 2290, 3010],
    o: [570, 840, 2410],
    u: [300, 870, 2240]
  };

  var state = {
    ctx: null,
    masterGain: null,
    musicGain: null,
    voiceGain: null,
    sfxGain: null,
    eqLow: null,
    eqMid: null,
    eqHigh: null,
    convolver: null,
    reverbWet: null,
    reverbDry: null,
    compressor: null,
    muted: false,
    ttsEnabled: true,
    hapticsEnabled: true,
    musicRunning: false,
    currentSceneId: "map_ambient",
    currentLocationId: "classroom_warm",
    musicTimer: null,
    musicStep: 0,
    activeTimers: [],
    systemVoices: [],
    voiceOverrideByGender: { female: "", male: "", creature: "" },
    unsubCallbacks: []
  };

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function bjorklund(k, n) {
    var steps = Math.max(1, Math.floor(n || 8));
    var pulses = Math.max(0, Math.min(steps, Math.floor(k || 0)));
    var pat = [];
    for (var i = 0; i < steps; i++) {
      pat.push(((i * pulses) % steps) < pulses ? 1 : 0);
    }
    return pat;
  }

  function ensureAudioContext() {
    if (typeof globalScope === "undefined") return null;
    var AudioCtx = globalScope.AudioContext || globalScope.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!state.ctx) {
      state.ctx = new AudioCtx();
      state.masterGain = state.ctx.createGain();
      state.musicGain = state.ctx.createGain();
      state.voiceGain = state.ctx.createGain();
      state.sfxGain = state.ctx.createGain();

      state.musicGain.gain.value = 0.24;
      state.voiceGain.gain.value = 0.85;
      state.sfxGain.gain.value = 0.60;
      state.masterGain.gain.value = state.muted ? 0.0 : 0.90;

      state.eqLow = state.ctx.createBiquadFilter();
      state.eqLow.type = "lowshelf";
      state.eqLow.frequency.value = 240;

      state.eqMid = state.ctx.createBiquadFilter();
      state.eqMid.type = "peaking";
      state.eqMid.frequency.value = 1400;
      state.eqMid.Q.value = 1.1;

      state.eqHigh = state.ctx.createBiquadFilter();
      state.eqHigh.type = "highshelf";
      state.eqHigh.frequency.value = 4200;

      state.reverbDry = state.ctx.createGain();
      state.reverbWet = state.ctx.createGain();
      state.convolver = state.ctx.createConvolver();

      state.compressor = state.ctx.createDynamicsCompressor();
      state.compressor.threshold.value = -14;
      state.compressor.ratio.value = 4;

      state.musicGain.connect(state.masterGain);
      state.voiceGain.connect(state.eqLow);
      state.sfxGain.connect(state.masterGain);

      state.eqLow.connect(state.eqMid);
      state.eqMid.connect(state.eqHigh);

      state.eqHigh.connect(state.reverbDry);
      state.eqHigh.connect(state.convolver);
      state.convolver.connect(state.reverbWet);

      state.reverbDry.connect(state.masterGain);
      state.reverbWet.connect(state.masterGain);

      state.masterGain.connect(state.compressor);
      state.compressor.connect(state.ctx.destination);

      applyAcousticLocation(state.currentLocationId);
    }
    if (state.ctx.state === "suspended") {
      try { state.ctx.resume(); } catch (e) {}
    }
    return state.ctx;
  }

  function buildImpulseResponse(ctx, durationSec) {
    var dur = Math.max(0.15, Math.min(2.2, Number(durationSec) || 0.45));
    var rate = ctx.sampleRate || 44100;
    var length = Math.floor(rate * dur);
    var impulse = ctx.createBuffer(2, length, rate);
    for (var ch = 0; ch < 2; ch++) {
      var data = impulse.getChannelData(ch);
      for (var i = 0; i < length; i++) {
        var decay = Math.pow(1 - i / length, 2.6);
        data[i] = (Math.random() * 2 - 1) * decay * 0.55;
      }
    }
    return impulse;
  }

  function applyAcousticLocation(locationId) {
    var loc = DATA.locations[locationId] || DATA.locations.classroom_warm;
    state.currentLocationId = loc.id;
    if (!state.ctx) return loc;
    try {
      state.eqLow.gain.setTargetAtTime(loc.lowGainDb, state.ctx.currentTime, 0.05);
      state.eqMid.gain.setTargetAtTime(loc.midGainDb, state.ctx.currentTime, 0.05);
      state.eqHigh.gain.setTargetAtTime(loc.highGainDb, state.ctx.currentTime, 0.05);
      state.convolver.buffer = buildImpulseResponse(state.ctx, loc.reverbSec);
      state.reverbWet.gain.setTargetAtTime(loc.reverbWet, state.ctx.currentTime, 0.05);
      state.reverbDry.gain.setTargetAtTime(1.0 - loc.reverbWet * 0.45, state.ctx.currentTime, 0.05);
    } catch (e) {}
    return loc;
  }

  function refreshSystemVoices() {
    if (typeof globalScope === "undefined" || !globalScope.speechSynthesis) return [];
    try {
      state.systemVoices = globalScope.speechSynthesis.getVoices() || [];
    } catch (e) {
      state.systemVoices = [];
    }
    return state.systemVoices;
  }

  function pickSystemVoiceForProfile(profile) {
    var voices = refreshSystemVoices();
    if (!voices || voices.length === 0) return null;

    var overrideName = state.voiceOverrideByGender[profile.gender];
    if (overrideName) {
      for (var k = 0; k < voices.length; k++) {
        if (voices[k].name === overrideName) return voices[k];
      }
    }

    var heVoices = [];
    for (var i = 0; i < voices.length; i++) {
      var lang = String(voices[i].lang || "").toLowerCase();
      if (lang.indexOf("he") === 0 || lang.indexOf("iw") === 0) {
        heVoices.push(voices[i]);
      }
    }
    var pool = heVoices.length > 0 ? heVoices : voices;

    var femaleHints = ["carmit", "hila", "shira", "noa", "tamar", "female", "woman", "girl", "samantha", "aria"];
    var maleHints = ["asaf", "avri", "guy", "daniel", "male", "man", "david", "mark"];
    var targetHints = (profile.gender === "female") ? femaleHints : maleHints;

    for (var j = 0; j < pool.length; j++) {
      var lowName = String(pool[j].name || "").toLowerCase();
      for (var h = 0; h < targetHints.length; h++) {
        if (lowName.indexOf(targetHints[h]) !== -1) return pool[j];
      }
    }
    /* If multiple Hebrew voices exist without obvious names, pick different indices by gender */
    if (pool.length > 1) {
      return profile.gender === "female" ? pool[0] : pool[1 % pool.length];
    }
    return pool[0];
  }

  /**
   * Real-time 3-Formant Vocal Tract Synthesizer (unmistakable gender/age/croc timbre)
   * Scales F1/F2/F3 by profile.tractScale and applies vibrato/bouncy pitch contour.
   */
  function playFormantVoiceSample(voiceIdOrObj, syllableCount) {
    var ctx = ensureAudioContext();
    if (!ctx || state.muted) return false;
    var prof = typeof voiceIdOrObj === "string" ? (VOICES_BY_ID[voiceIdOrObj] || VOICES_BY_ID.avital) : (voiceIdOrObj || VOICES_BY_ID.avital);
    if (prof.defaultLocation) applyAcousticLocation(prof.defaultLocation);

    var now = ctx.currentTime + 0.02;
    var count = Math.max(2, Math.min(6, Number(syllableCount) || 3));
    var vowelSeq = prof.gender === "female" ? ["a", "i", "e", "a"] : (prof.gender === "creature" ? ["o", "a", "i", "o"] : ["o", "u", "a", "e"]);
    var stepDur = prof.ageGroup === "senior" ? 0.14 : (prof.ageGroup === "child" || prof.ageGroup === "baby_croc" ? 0.085 : 0.105);

    for (var s = 0; s < count; s++) {
      var t0 = now + s * (stepDur + 0.025);
      var osc = ctx.createOscillator();
      var lfo = ctx.createOscillator();
      var lfoGain = ctx.createGain();
      var env = ctx.createGain();

      osc.type = prof.waveType || "sawtooth";
      var pitchContour = 1.0 + (s === count - 1 ? -0.07 : (s % 2 === 0 ? 0.04 : 0.08));
      var baseF0 = (prof.formantF0 || 180) * pitchContour;
      osc.frequency.setValueAtTime(baseF0, t0);

      if (prof.vocalEffect === "croc_bouncy") {
        osc.frequency.exponentialRampToValueAtTime(baseF0 * 1.26, t0 + stepDur * 0.45);
        osc.frequency.exponentialRampToValueAtTime(baseF0 * 0.88, t0 + stepDur);
      } else if (prof.vocalEffect === "sparkly") {
        osc.frequency.exponentialRampToValueAtTime(baseF0 * 1.12, t0 + stepDur * 0.6);
      } else if (prof.vocalEffect === "deep_warm") {
        osc.frequency.exponentialRampToValueAtTime(baseF0 * 0.94, t0 + stepDur);
      }

      lfo.frequency.value = prof.vibratoHz || 5.0;
      lfoGain.gain.value = prof.vibratoDepth || 3.0;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      var vKey = vowelSeq[s % vowelSeq.length];
      var baseFormants = BASE_VOWELS[vKey] || BASE_VOWELS.a;
      var scale = prof.tractScale || 1.0;

      env.gain.setValueAtTime(0.001, t0);
      env.gain.linearRampToValueAtTime(0.28, t0 + 0.018);
      env.gain.exponentialRampToValueAtTime(0.001, t0 + stepDur);

      for (var f = 0; f < 3; f++) {
        var bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(Math.min(4800, baseFormants[f] * scale), t0);
        bp.Q.value = f === 0 ? 6.5 : (f === 1 ? 8.0 : 10.0);
        osc.connect(bp);
        bp.connect(env);
      }

      env.connect(state.voiceGain);
      osc.start(t0);
      lfo.start(t0);
      osc.stop(t0 + stepDur + 0.03);
      lfo.stop(t0 + stepDur + 0.03);
    }
    return true;
  }

  function playCharacterChime(voiceId) {
    var ctx = ensureAudioContext();
    if (!ctx || state.muted) return false;
    var prof = VOICES_BY_ID[voiceId] || VOICES_BY_ID.avital;
    var notes = prof.chimeMidi || [72, 76, 79];
    var now = ctx.currentTime + 0.01;
    for (var i = 0; i < notes.length; i++) {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = prof.waveType === "sawtooth" ? "triangle" : (prof.waveType || "sine");
      osc.frequency.setValueAtTime(midiToFreq(notes[i]), now + i * 0.055);
      g.gain.setValueAtTime(0.001, now + i * 0.055);
      g.gain.linearRampToValueAtTime(0.14, now + i * 0.055 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.13);
      osc.connect(g);
      g.connect(state.voiceGain);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.15);
    }
    return true;
  }

  function stopSpeaking() {
    if (typeof globalScope !== "undefined" && globalScope.speechSynthesis) {
      try { globalScope.speechSynthesis.cancel(); } catch (e) {}
    }
    while (state.activeTimers.length > 0) {
      clearTimeout(state.activeTimers.pop());
    }
  }

  /**
   * Main Speech API: plays unmistakable vocal formant intro + speaks clean Hebrew text
   * with calibrated gender/age pitch, rate, and acoustic environment.
   */
  function speak(voiceId, text, options) {
    var opts = options || {};
    var prof = VOICES_BY_ID[voiceId] || VOICES_BY_ID.avital;
    var locId = opts.locationId || prof.defaultLocation || state.currentLocationId;
    applyAcousticLocation(locId);

    if (opts.stopPrevious !== false) stopSpeaking();

    /* 1. Play unmistakable vocal tract formant signature (gender/age/croc timbre) */
    if (opts.withFormantIntro !== false) {
      playFormantVoiceSample(prof, 3);
    }

    var speechText = String(text || prof.sampleLine || "").trim();
    if (!speechText || !state.ttsEnabled || state.muted) {
      if (typeof opts.onEnd === "function") opts.onEnd();
      return { voiceId: prof.id, mode: "formant_only" };
    }

    if (typeof globalScope !== "undefined" && globalScope.speechSynthesis && typeof globalScope.SpeechSynthesisUtterance === "function") {
      try {
        var utter = new globalScope.SpeechSynthesisUtterance(speechText);
        utter.lang = prof.ttsLang || "he-IL";
        utter.pitch = Math.max(0.5, Math.min(2.0, Number(opts.pitch || prof.ttsPitch || 1.0)));
        utter.rate = Math.max(0.65, Math.min(1.5, Number(opts.rate || prof.ttsRate || 1.0)));
        utter.volume = state.muted ? 0 : 1.0;

        var sysVoice = pickSystemVoiceForProfile(prof);
        if (sysVoice) utter.voice = sysVoice;

        utter.onend = function() {
          if (typeof opts.onEnd === "function") opts.onEnd();
        };
        utter.onerror = function() {
          if (typeof opts.onEnd === "function") opts.onEnd();
        };

        var delayMs = opts.withFormantIntro !== false ? 260 : 10;
        var tid = setTimeout(function() {
          try { globalScope.speechSynthesis.speak(utter); } catch (e) {}
        }, delayMs);
        state.activeTimers.push(tid);
        return { voiceId: prof.id, mode: "tts_plus_formant", systemVoice: sysVoice ? sysVoice.name : "default" };
      } catch (e) {}
    }

    /* Offline fallback if speechSynthesis unavailable */
    playFormantVoiceSample(prof, 5);
    if (typeof opts.onEnd === "function") {
      var tid2 = setTimeout(opts.onEnd, 650);
      state.activeTimers.push(tid2);
    }
    return { voiceId: prof.id, mode: "offline_formant_fallback" };
  }

  function speakDialogueSequence(turns, onTurnStart, onComplete) {
    stopSpeaking();
    var list = Array.isArray(turns) ? turns : [];
    var idx = 0;
    function next() {
      if (idx >= list.length) {
        if (typeof onComplete === "function") onComplete();
        return;
      }
      var turn = list[idx++];
      if (typeof onTurnStart === "function") onTurnStart(turn, idx - 1);
      speak(turn.voiceId, turn.text, {
        locationId: turn.locationId,
        stopPrevious: false,
        onEnd: function() {
          var t = setTimeout(next, 260);
          state.activeTimers.push(t);
        }
      });
    }
    next();
  }

  function playSFX(sfxName) {
    var ctx = ensureAudioContext();
    if (!ctx || state.muted) return false;
    var sfx = DATA.sfxCatalog[sfxName] || DATA.sfxCatalog.button_3d_press;
    var now = ctx.currentTime + 0.005;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = sfx.wave || "sine";
    osc.frequency.setValueAtTime(sfx.freq || 440, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, sfx.endFreq || 660), now + (sfx.dur || 0.1));
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + (sfx.dur || 0.1));
    osc.connect(g);
    g.connect(state.sfxGain);
    osc.start(now);
    osc.stop(now + (sfx.dur || 0.1) + 0.02);
    return true;
  }

  function triggerHaptic(pattern) {
    if (!state.hapticsEnabled) return false;
    try {
      if (globalScope.navigator && typeof globalScope.navigator.vibrate === "function") {
        globalScope.navigator.vibrate(pattern || 12);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function startMusic(sceneId) {
    var ctx = ensureAudioContext();
    if (!ctx) return false;
    if (sceneId && DATA.scenes[sceneId]) state.currentSceneId = sceneId;
    stopMusic();
    state.musicRunning = true;
    var sc = DATA.scenes[state.currentSceneId] || DATA.scenes.map_ambient;
    var stepMs = Math.round((60000 / (sc.bpm || 84)) / 2);
    state.musicTimer = setInterval(function() {
      if (!state.musicRunning || state.muted || !state.ctx) return;
      var chord = sc.chords[Math.floor(state.musicStep / 4) % sc.chords.length];
      var noteMidi = sc.rootMidi + chord[state.musicStep % chord.length];
      var now = state.ctx.currentTime + 0.01;
      var osc = state.ctx.createOscillator();
      var g = state.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(midiToFreq(noteMidi), now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.09, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(g);
      g.connect(state.musicGain);
      osc.start(now);
      osc.stop(now + 0.38);
      state.musicStep += 1;
    }, stepMs);
    return true;
  }

  function stopMusic() {
    state.musicRunning = false;
    if (state.musicTimer !== null) {
      clearInterval(state.musicTimer);
      state.musicTimer = null;
    }
  }

  function setScene(sceneId) {
    if (DATA.scenes[sceneId]) {
      state.currentSceneId = sceneId;
      if (state.musicRunning) startMusic(sceneId);
    }
  }

  function crossfadeTo(sceneId) {
    setScene(sceneId);
  }

  function getVoicesByFilter(filterObj) {
    var f = filterObj || {};
    return DATA.voices.filter(function(item) {
      if (f.gender && f.gender !== "all" && item.gender !== f.gender) return false;
      if (f.ageGroup && f.ageGroup !== "all" && item.ageGroup !== f.ageGroup) return false;
      if (f.category && f.category !== "all" && item.category !== f.category) return false;
      if (f.locationId && f.locationId !== "all" && item.defaultLocation !== f.locationId) return false;
      return true;
    });
  }

  function init() {
    refreshSystemVoices();
    if (typeof globalScope !== "undefined" && globalScope.speechSynthesis) {
      try {
        globalScope.speechSynthesis.onvoiceschanged = function() { refreshSystemVoices(); };
      } catch (e) {}
    }
    return {
      version: VERSION,
      agentId: AGENT_ID,
      totalVoices: DATA.voices.length,
      totalLocations: Object.keys(DATA.locations).length
    };
  }

  function mount() {
    init();
    return true;
  }

  function cleanup() {
    stopSpeaking();
    stopMusic();
    while (state.unsubCallbacks.length > 0) {
      try { state.unsubCallbacks.pop()(); } catch (e) {}
    }
    if (state.ctx && state.ctx.state === "running") {
      try { state.ctx.suspend(); } catch (e) {}
    }
    return true;
  }

  var api = {
    version: VERSION,
    agentId: AGENT_ID,
    SCENES: DATA.scenes,
    CHARACTER_VOICES: CHARACTER_VOICES,
    VOICES_48: DATA.voices,
    VOICES_BY_ID: VOICES_BY_ID,
    ACOUSTIC_LOCATIONS: DATA.locations,
    SFX_CATALOG: DATA.sfxCatalog,
    init: init,
    mount: mount,
    cleanup: cleanup,
    startMusic: startMusic,
    stopMusic: stopMusic,
    crossfadeTo: crossfadeTo,
    setScene: setScene,
    setLocation: applyAcousticLocation,
    speak: speak,
    speakDialogueSequence: speakDialogueSequence,
    stopSpeaking: stopSpeaking,
    playCharacterChime: playCharacterChime,
    playFormantVoiceSample: playFormantVoiceSample,
    playSFX: playSFX,
    triggerHaptic: triggerHaptic,
    getVoicesByFilter: getVoicesByFilter,
    getAvailableSystemVoices: refreshSystemVoices,
    setSystemVoiceOverride: function(gender, voiceName) {
      state.voiceOverrideByGender[gender] = voiceName || "";
      return state.voiceOverrideByGender;
    },
    setVolume: function(channel, val) {
      var v = Math.max(0, Math.min(1, Number(val)));
      if (!state.ctx) return v;
      if (channel === "music" && state.musicGain) state.musicGain.gain.value = v;
      else if (channel === "voice" && state.voiceGain) state.voiceGain.gain.value = v;
      else if (channel === "sfx" && state.sfxGain) state.sfxGain.gain.value = v;
      else if (state.masterGain) state.masterGain.gain.value = v;
      return v;
    },
    setMuted: function(m) {
      state.muted = Boolean(m);
      if (state.masterGain) state.masterGain.gain.value = state.muted ? 0 : 0.9;
      if (state.muted) stopSpeaking();
      return state.muted;
    },
    toggleMute: function() {
      return api.setMuted(!state.muted);
    },
    setTtsEnabled: function(v) { state.ttsEnabled = Boolean(v); return state.ttsEnabled; },
    setHapticsEnabled: function(v) { state.hapticsEnabled = Boolean(v); return state.hapticsEnabled; },
    getStatus: function() {
      return {
        version: VERSION,
        totalVoices: DATA.voices.length,
        totalLocations: Object.keys(DATA.locations).length,
        currentSceneId: state.currentSceneId,
        currentLocationId: state.currentLocationId,
        muted: state.muted,
        ttsEnabled: state.ttsEnabled,
        musicRunning: state.musicRunning
      };
    },
    bjorklund: bjorklund,
    midiToFreq: midiToFreq
  };

  globalScope.OpenU = globalScope.OpenU || {};
  globalScope.OpenU.Wave8 = globalScope.OpenU.Wave8 || {};
  globalScope.OpenU.Wave8.AudioVoiceAndMusic = api;
  globalScope.OpenU.Wave8.VoicesStudio48 = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
