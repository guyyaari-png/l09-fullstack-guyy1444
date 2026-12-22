# L09 · תרגיל כיתה: שרתים, מנהרות ו-Full-Stack

**קוד קבוצה:** `guyy1444` · **הגשה:** יחיד · **קורס:** סוכני AI ו-Vibe Coding, שיעור 9 (ד״ר יורם סגל)

> **סטטוס: טיוטה.** החלקים המסומנים ב-⏳ עוד לא בוצעו.

## כתובות
| מה | כתובת |
|---|---|
| האתר (חדר האוכל) | https://agent-card-guy.guyyaari11.workers.dev |
| ה-Worker (המטבח) | https://chef-kitchen.guyyaari11.workers.dev/?dish=1 (⏳ עדיין Hello World) |

## מה יש כאן
| קובץ | תפקיד |
|---|---|
| `site/index.html` | כרטיס הסוכן והתפריט. כל כפתור שואל את המטבח |
| `worker/worker.js` | השף: 3 מנות, תשובת JSON וכותרת CORS |
| `local/hello.html` | הדף היחיד שנחשף במנהרה |
| `diagram.md` | המסלול של שאלה אחת |
| `screens/` | ⏳ חמישה צילומים |

## Tunnel
⏳ הכתובת והשעה.

## שגיאה שקרתה ואיך טופלה
ב-22-12-2026 המנהרה קיבלה כתובת, אבל הדף לא נפתח. בלוג של cloudflared הופיע:

```text
ERR Failed to dial a quic connection error="failed to dial to edge with quic: timeout: no recent network activity"
```

ניסיון אחד עם `--protocol http2` נכשל גם הוא (`dial tcp 198.41.192.107:7844: i/o timeout`). המסקנה: הרשת חוסמת יציאה בפורט 7844, גם ב-UDP וגם ב-TCP. ⏳ הפתרון מהמצגת: נקודה חמה מהטלפון.

## מה לא הייתי חושף לעולם ולמה
⏳

## הרצה מקומית (Mac)
```bash
cd worker && npx wrangler@4 dev --port 8787      # המטבח
python3 -m http.server 8081 --bind 127.0.0.1 -d site    # האתר: http://127.0.0.1:8081
python3 -m http.server 8080 --bind 127.0.0.1 -d local   # הדף המקומי
./cloudflared tunnel --url http://127.0.0.1:8080        # המנהרה
```
