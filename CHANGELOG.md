# Changelog
כל השינויים החשובים במערכת יתועדו בקובץ זה.

## [1.0.0] - 2025-01-15

### ✅ תכונות חדשות שנוספו

#### שלב 5 - מערכת החזרת אבנים מפועל
- **Backend API**:
  - `POST /api/stones/:id/return-from-worker` - החזרת אבן מפועל
  - `POST /api/stones/scan/return` - סריקת ברקוד להחזרה
  - זיכוי אוטומטי לפועל
  - שמירת היסטוריית עבודה מלאה
  
- **Frontend**:
  - דף חדש `/workers/return` - ReturnStones.jsx
  - סריקת ברקוד באמצעות input או סורק פיזי
  - טופס החזרה מלא עם משקל, זמן, הערות
  - אימות שהאבן משויכת לפועל הנכון

#### שלב 12 - מערכת התראות בזמן אמת
- **Backend**:
  - מודל `Notification.js` עם 12 סוגי התראות
  - Routes מלאים: `/api/notifications`
  - API למעקב, סימון כנקרא, מחיקה
  - תמיכה בהתראות גלובליות ואישיות
  
- **Frontend**:
  - רכיב `NotificationCenter.jsx` עם פעמון
  - מונה התראות שלא נקראו
  - פאנל נפתח עם פילטרים
  - אייקונים לפי חומרה
  - Polling אוטומטי כל 30 שניות

#### שלב 9 - מרכז דוחות מפורט
- **Frontend**:
  - דף חדש `/reports` - ReportsCenter.jsx
  - 8 סוגי דוחות: ביצועים, איכות, תשלומים, זמנים
  - פילטרים מתקדמים: תאריך, פועל, סטטוס
  - הפקה ל-PDF
  - רשימת דוחות אחרונים

#### שלב 22 - מערכת אימות מלאה
- **Backend**:
  - מודל `User.js` עם הצפנת סיסמאות
  - JWT Token + Refresh Token
  - 5 רמות הרשאה
  - נעילת חשבון אחרי 5 ניסיונות
  - שחזור סיסמה
  
- **Frontend**:
  - דף `/login` - Login.jsx
  - טופס התחברות מעוצב
  - זכור אותי
  - הודעות שגיאה מפורטות

#### שלב 25 - ניהול תיקונים (Rework)
- **Frontend**:
  - דף `/rework` - ReworkManagement.jsx
  - רשימת אבנים הדורשות תיקון
  - טופס החזרה לשלב קודם
  - תיעוד סיבת תיקון
  - סטטיסטיקות תיקונים

#### שלב 33 - מיתוג המערכת
- יצירת לוגו SVG מקצועי
- שילוב בכל דפי המערכת
- עיצוב יהלום כסמל
- טקסט בעברית ואנגלית

### 🔧 שיפורים

#### מודל Stone.js
- הוספת שדות: `assignedWorker`, `currentStage`, `assignedAt`
- הוספת `workHistory` מלא עם תשלומים
- הוספת `specialFlags` לאבנים מיוחדות
- סטטוסים חדשים: `assigned_to_worker`, `returned_from_worker`, `rework_needed`

#### Layout.jsx
- שילוב NotificationCenter בתפריט עליון
- החלפת אייקון Gem בלוגו SVG
- תפריט ניווט מעודכן עם 11 דפים

#### Server.js
- הוספת routes: `/api/notifications`, `/api/auth`
- שיפור טיפול בשגיאות
- הוספת middleware לאבטחה

### 🎨 עיצוב
- לוגו מקצועי עם יהלום
- צבעי Primary מעודכנים
- אנימציות Framer Motion
- Responsive Design מלא

### 📦 Dependencies שנוספו
- `bcryptjs` - הצפנת סיסמאות
- `jsonwebtoken` - JWT tokens
- `crypto` - יצירת tokens

### 🐛 תיקוני באגים
- תיקון שגיאות `ERR_MODULE_NOT_FOUND`
- תיקון בעיות port
- תיקון imports חסרים
- שיפור טיפול בשגיאות MongoDB

---

## [0.5.0] - 2025-01-10

### ✅ תכונות בסיסיות
- ייבוא אבנים מאקסל
- ניהול פועלים
- מערכת ברקודים
- תהליכי ליטוש
- נתוני גמולוגיה
- גיבוי ושחזור

### 🎯 מבנה הפרויקט
- Backend: Node.js + Express + MongoDB
- Frontend: React + Vite + Tailwind
- Monorepo עם root package.json

---

## סוגי שינויים
- `✅ Added` - תכונות חדשות
- `🔧 Changed` - שינויים בתכונות קיימות
- `❌ Deprecated` - תכונות שיוסרו בגרסה הבאה
- `🗑️ Removed` - תכונות שהוסרו
- `🐛 Fixed` - תיקוני באגים
- `🔒 Security` - תיקוני אבטחה

