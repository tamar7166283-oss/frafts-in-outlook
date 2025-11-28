# 📧 Outlook Draft Creator - מערכת יצירת טיוטות אוטומטית

מערכת לגיוס משאבי אנוש המאפשרת יצירת טיוטות מייל ב-Outlook המקומי מתוך אפליקציית Web, כולל קבצים מצורפים.

## 🎯 מטרת הפרויקט

במקום לשלוח מיילים ישירות מהאפליקציה (שמצריך הגדרת SMTP ואימות), המערכת יוצרת **טיוטות** ב-Outlook המקומי של המשתמש. כך:
- המגייס שומר על המייל האישי שלו
- יכול לערוך ולבדוק כל מייל לפני שליחה
- לא צריך לחשוף סיסמאות או tokens

## 🏗️ ארכיטקטורה

```
┌──────────────────┐
│  אפליקציית Web  │
│   (React)        │
└────────┬─────────┘
         │ HTTP POST
         ↓
┌──────────────────┐
│  Local Service   │
│   (Node.js)      │
└────────┬─────────┘
         │ COM/AppleScript
         ↓
┌──────────────────┐
│    Outlook       │
│   (טיוטות)      │
└──────────────────┘
```

## 📋 דרישות מקדימות

### תוכנה נדרשת:
- ✅ **Node.js** 16 ומעלה ([הורד כאן](https://nodejs.org/))
- ✅ **Microsoft Outlook** (Windows) או **Outlook for Mac** (macOS)
- ✅ דפדפן מודרני (Chrome, Firefox, Edge, Safari)

### מערכות הפעלה נתמכות:
- ✅ Windows 10/11
- ✅ macOS 10.15+
- ⚠️ Linux - תמיכה מוגבלת (Outlook לא זמין)

## 🚀 התקנה מהירה

### שלב 1: שכפול הפרויקט
```bash
git clone https://github.com/your-repo/outlook-draft-creator.git
cd outlook-draft-creator
```

### שלב 2: התקנת Dependencies
```bash
npm install
```

### שלב 3: בדיקת תקינות
```bash
npm test
```

אם הכל תקין, תראה:
```
✅ כל הבדיקות עברו בהצלחה!
🚀 אתה מוכן להריץ: npm start
```

### שלב 4: הרצת השרת
```bash
npm start
```

תראה:
```
╔════════════════════════════════════════════╗
║  Local Service Running on port 3000       ║
║  Status: Ready to create Outlook drafts   ║
╚════════════════════════════════════════════╝
```

### שלב 5: פתיחת האפליקציה
פתח את אפליקציית ה-Web בדפדפן:
- **בפיתוח מקומי:** `http://localhost:3001`
- **בשרת:** `https://your-domain.com`

## 📖 שימוש

### 1. מילוי הטופס
- **נושא המייל:** כותרת המייל
- **נמענים:** כתובות מייל מופרדות בפסיקים
  ```
  hr@company1.com, jobs@company2.com, recruiter@company3.com
  ```
- **תוכן:** גוף ההודעה
- **קובץ מצורף:** קורות חיים (PDF/DOC/DOCX, עד 10MB)

### 2. לחיצה על "צור טיוטות"
המערכת:
- ✅ בודקת את כל השדות
- ✅ מעלה את הקובץ ל-Local Service
- ✅ יוצרת טיוטה נפרדת עבור כל נמען
- ✅ מצרפת את הקובץ לכל טיוטה

### 3. עריכה ושליחה
- פתח את Outlook
- עבור לתיקיית **Drafts** (טיוטות)
- בדוק וערוך את המיילים
- שלח בלחיצה על Send

## 🔧 תצורה מתקדמת

### שינוי פורט השרת
בקובץ `server.js`, שנה:
```javascript
const PORT = 3000; // שנה ל-5000 או כל פורט אחר
```

### שינוי גודל קובץ מקסימלי
בקובץ `server.js`, במקום:
```javascript
limits: { fileSize: 10 * 1024 * 1024 } // 10MB
```
שנה ל:
```javascript
limits: { fileSize: 20 * 1024 * 1024 } // 20MB
```

### שינוי תיקיית העלאות
```javascript
const uploadDir = path.join(__dirname, 'my-uploads');
```

## 🐛 פתרון בעיות נפוצות

### בעיה: "Cannot connect to Local Service"
**פתרון:**
```bash
# 1. ודא שהשרת רץ:
npm start

# 2. בדוק את הפורט:
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux

# 3. בדוק Firewall
```

### בעיה: "PowerShell execution policy"
**פתרון (Windows):**
```powershell
# הרץ PowerShell כ-Administrator:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### בעיה: טיוטות לא נוצרות
**בדיקות:**
1. ✅ Outlook פתוח?
2. ✅ יש הרשאות Administrator?
3. ✅ הקובץ קיים בתיקיית uploads/?

**דיבוג:**
```bash
# הוסף logs:
console.log('File path:', file.path);
console.log('Recipients:', recipientList);
```

### בעיה: קובץ לא מתצורף
**פתרון:**
```javascript
// ודא שהנתיב מוחלט:
const fullPath = path.resolve(file.path);
$mail.Attachments.Add("${fullPath}")
```

## 📁 מבנה הפרויקט

```
outlook-draft-creator/
├── server.js              # שרת Node.js
├── package.json           # תצורת הפרויקט
├── test-connection.js     # סקריפט בדיקה
├── uploads/               # קבצים זמניים
├── web-app/              # אפליקציית React
│   ├── src/
│   │   ├── App.jsx       # קומפוננטה ראשית
│   │   └── index.js
│   └── public/
└── README.md             # (קובץ זה)
```

## 🔒 אבטחה

### הגנה נוכחית:
- ✅ בדיקת גודל קבצים (מונע DOS)
- ✅ CORS מוגדר (רק origins מאושרים)
- ✅ Validation של שדות (מונע injection)

### מה חסר (לייצור):
- ⚠️ אין אימות משתמשים (JWT)
- ⚠️ אין הצפנה (HTTPS)
- ⚠️ אין rate limiting

**הוסף בייצור:**
```javascript
// JWT Authentication
const jwt = require('jsonwebtoken');

// Rate Limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 דקות
  max: 100 // 100 בקשות
});
app.use('/create-drafts', limiter);

// HTTPS
const https = require('https');
const fs = require('fs');
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};
https.createServer(options, app).listen(3000);
```

## 🚀 הרחבות עתידיות

### תכונות מתוכננות:
- [ ] תבניות מייל מוכנות
- [ ] תזמון שליחה (scheduled send)
- [ ] היסטוריית מיילים
- [ ] דו"חות (analytics)
- [ ] תמיכה ב-Gmail (OAuth2)
- [ ] אפליקציה ניידת (React Native)

### תרומה לפרויקט:
```bash
# 1. Fork הפרויקט
# 2. צור branch חדש
git checkout -b feature/amazing-feature

# 3. Commit השינויים
git commit -m 'Add amazing feature'

# 4. Push ל-branch
git push origin feature/amazing-feature

# 5. פתח Pull Request
```

## 📝 רישיון

MIT License - ראה קובץ LICENSE לפרטים

## 👥 תמיכה

- 📧 **Email:** support@example.com
- 🐛 **Issues:** [GitHub Issues](https://github.com/your-repo/issues)
- 📚 **Docs:** [Wiki](https://github.com/your-repo/wiki)

## 🙏 תודות

- **Microsoft Outlook Team** - על ה-COM API המצוין
- **Express.js** - פריימוורק מהיר ופשוט
- **React Team** - ספרייה מדהימה לבניית UI

---

**בהצלחה עם הגיוס! 🎉**