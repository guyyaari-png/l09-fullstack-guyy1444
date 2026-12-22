# המסלול של שאלה אחת

```mermaid
sequenceDiagram
    participant P as טלפון (הסועד)
    participant S as האתר ב-Cloudflare (חדר האוכל)
    participant W as Worker (המטבח)
    P->>S: פותחים את הכתובת של האתר
    S-->>P: index.html
    P->>W: לחיצה על הכפתור: GET ?dish=1
    Note over W: השף בודק את המנה
    W-->>P: JSON עם nuts: true + כותרת CORS
    Note over P: התשובה מופיעה ליד המנה
```

הדף עצמו מגיע מהאתר, אבל הקריאה למטבח יוצאת **מהדפדפן בטלפון**, לא מהשרת של האתר. לכן הדפדפן בודק את הכותרת `Access-Control-Allow-Origin`: האתר והמטבח יושבים בשתי כתובות שונות.
