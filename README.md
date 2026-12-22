# L09 · תרגיל כיתה: שרתים, מנהרות ו-Full-Stack

**קוד קבוצה:** `guyy1444` · **הגשה:** בנפרד · **קורס:** סוכני AI ו-Vibe Coding, שיעור 9 (ד״ר יורם סגל)

> **עבודה בזוג, הגשה נפרדת:** גיא בנה את האתר שלו, את המטבח ואת המנהרה. פז (`paznisim`) בנה והעלה כרטיס משלו וחיבר אותו לאותו מטבח. כל אחד מגיש בנפרד. את המנהרה בדק גיא מהטלפון שלו, ברשת סלולרית. ה-commit שרשום על שם `YOUR_GITHUB_USER` הוא של פז: שם המשתמש לא הוחלף בהגדרת git.

## כתובות
| מה | כתובת |
|---|---|
| האתר (חדר האוכל) | https://agent-card-guy.guyyaari11.workers.dev |
| האתר של פז | https://agent-card-paz.pages.dev |
| ה-Worker (המטבח המשותף) | https://chef-kitchen.guyyaari11.workers.dev/?dish=1 |

## מה יש כאן
| קובץ | תפקיד |
|---|---|
| `site/index.html` | כרטיס הסוכן והתפריט. כל כפתור שואל את המטבח |
| `site-paz/index.html` | הכרטיס של פז, מחובר לאותו מטבח |
| `worker/worker.js` | השף: 3 מנות, תשובת JSON וכותרת CORS |
| `local/hello.html` | הדף היחיד שנחשף במנהרה |
| `diagram.md` | המסלול של שאלה אחת |
| `screens/` | שישה צילומים |

## צילומים מהטלפון (ברשת סלולרית)
| האתר | פתק ההזמנה מהמטבח | הכפתור עובד |
|---|---|---|
| ![האתר](screens/1-site-phone.png) | ![המטבח](screens/2-kitchen-note-phone.png) | ![הכפתור עובד](screens/3-button-works-phone.png) |

**האתר של פז, מהטלפון:** כתובת אחרת, אותו מטבח.

<img src="screens/mobile-check.jpeg" width="300" alt="האתר של פז עם תשובות המטבח">

## Tunnel
- **כתובת:** `https://fort-lesson-linux-animal.z1.trycloudflare.com/hello.html`
- **נפתחה:** 22-12-2026 בשעה 17:06. בטלפון, ברשת סלולרית, הדף נפתח ב-17:08.
- **נסגרה:** 17:09. אחרי הסגירה אותה כתובת מחזירה 530, `error code: 1033`.

| לפני הסגירה | אחרי הסגירה |
|---|---|
| ![הדף מהמחשב שלי](screens/4-tunnel-phone.png) | ![Error 1033](screens/5-tunnel-closed-phone.png) |

## שגיאה שקרתה ואיך טופלה
אחרי שהאתר עלה, לחיצה על "יש בזה אגוזים?" לא החזירה תשובה. ב-Console הופיע:

```text
Access to fetch at 'https://chef-kitchen.guyyaari11.workers.dev/?dish=1' from origin 'https://agent-card-guy.guyyaari11.workers.dev' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

**הסיבה:** ה-Worker עוד הריץ את קוד ברירת המחדל (Hello World), בלי הכותרת. **התיקון:** הדבקת `worker/worker.js`, שמחזיר `Access-Control-Allow-Origin: *`, ב-Edit code ולחיצה על Deploy. בניסיון הראשון ה-Deploy נכשל, כי הודבקה בטעות פקודת טרמינל במקום הקוד. אחרי התיקון שלושת הכפתורים עובדים.

### בעיה שנייה: המנהרה
ב-22-12-2026 cloudflared קיבל כתובת, אבל הדף לא נפתח: `failed to dial to edge with quic: timeout`. גם ניסיון אחד עם `--protocol http2` נכשל. הרשת חוסמת יציאה בפורט 7844. **הפתרון:** נקודה חמה מהטלפון. הכתובת הראשונה שם לא התפרסמה ב-DNS בזמן שבדקתי, והפעלה מחדש אחת נתנה כתובת שעבדה.

## מה לא הייתי חושף לעולם ולמה
לעולם לא אחשוף את תיבת המייל ואת הסיסמאות שלי, כי מי שמגיע אליהן יכול להתחזות אליי, לאפס סיסמאות בחשבונות אחרים ולשלוח בשמי הודעות פישינג, כמו "יש לך תשלום לכביש 6".

## הרצה מקומית (Mac)
```bash
cd worker && npx wrangler@4 dev --port 8787      # המטבח
python3 -m http.server 8081 --bind 127.0.0.1 -d site    # האתר: http://127.0.0.1:8081
python3 -m http.server 8080 --bind 127.0.0.1 -d local   # הדף המקומי
./cloudflared tunnel --url http://127.0.0.1:8080        # המנהרה
```
