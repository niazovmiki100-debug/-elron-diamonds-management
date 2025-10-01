# 💎 יהלומי אלרון - מערכת ניהול יהלומים מתקדמת
## ELRON DIAMONDS Management System

<div align="center">
  <img src="frontend/public/logo.svg" alt="Elron Diamonds Logo" width="200"/>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
  [![Node.js](https://img.shields.io/badge/Node.js-v20+-green.svg)](https://nodejs.org/)
  [![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-6+-green.svg)](https://www.mongodb.com/)
</div>

---

## 📋 תוכן עניינים

- [אודות המערכת](#אודות-המערכת)
- [תכונות עיקריות](#תכונות-עיקריות)
- [טכנולוגיות](#טכנולוגיות)
- [התקנה והרצה](#התקנה-והרצה)
- [מבנה הפרויקט](#מבנה-הפרויקט)
- [תיעוד API](#תיעוד-api)
- [רשימת תכונות מלאה](#רשימת-תכונות-מלאה)
- [צילומי מסך](#צילומי-מסך)

---

## 🎯 אודות המערכת

מערכת ניהול מתקדמת ליהלומי אלרון בע"מ, המיועדת לניהול מלא של תהליכי ייצור יהלומים החל מייבוא אבנים, דרך כל שלבי העיבוד, ועד למוצר המוגמר.

המערכת כוללת:
- ✅ ניהול מלא של מלאי אבנים
- ✅ מעקב אחר תהליכי ליטוש ועיבוד
- ✅ ניהול פועלים ותשלומים
- ✅ מערכת ברקודים מתקדמת
- ✅ דוחות ואנליטיקס מפורטים
- ✅ מערכת התראות בזמן אמת
- ✅ ממשק מותאם לנייד ומחשב

---

## 🌟 תכונות עיקריות

### 📦 ניהול אבנים
- **ייבוא מאקסל** - הדבקה ישירה מטבלאות Excel
- **פיצול אבנים** - ניהול אבנים שהתפצלו לאחר ניסור
- **מערכת ברקודים** - QR Code ו-CODE128 לכל אבן
- **מעקב משקלים** - תיעוד משקל בכל שלב

### 👷 ניהול פועלים
- **תיק אישי לכל פועל** - מעקב מלא אחר עבודות
- **החזרת אבנים** - סריקת ברקוד והחזרה מפועל
- **זיכוי אוטומטי** - חישוב תשלומים לפי משקל ושלב
- **תעודות משלוח** - חתימה דיגיטלית ושליחה לוואטסאפ

### 📊 דוחות ואנליטיקס
- **8 סוגי דוחות** - ביצועים, איכות, תשלומים ועוד
- **ייצוא ל-PDF/Excel** - דוחות מעוצבים להורדה
- **סטטיסטיקות בזמן אמת** - גרפים ותרשימים
- **היסטוריית עבודה** - מעקב מלא אחר כל פעולה

### 🔐 אבטחה וניהול משתמשים
- **מערכת התחברות** - JWT Token + Refresh Token
- **5 רמות הרשאה** - Admin, Manager, Supervisor, Worker, Viewer
- **נעילת חשבון** - אחרי 5 ניסיונות כושלים
- **שחזור סיסמה** - באמצעות אימייל

### 🔔 התראות
- **מרכז התראות** - עדכונים בזמן אמת
- **12 סוגי התראות** - סטטוס, תשלומים, איכות
- **Polling אוטומטי** - כל 30 שניות
- **פילטר חכם** - נקראו / לא נקראו

### 🔄 תהליכי עבודה
- **תהליך ליטוש לפי צורה** - Round, Princess, Oval, וכו'
- **חזרה על עבודה (Rework)** - ניהול תיקונים
- **מעקב זמנים** - זיהוי עיכובים
- **בקרת איכות** - תיעוד פגמים וסטיות

---

## 🛠️ טכנולוגיות

### Backend
- **Node.js** v20+ - סביבת הרצה
- **Express.js** - שרת API
- **MongoDB** + **Mongoose** - בסיס נתונים
- **JWT** - אימות משתמשים
- **bcryptjs** - הצפנת סיסמאות
- **QRCode** + **jsbarcode** - יצירת ברקודים

### Frontend
- **React** 18+ - ספריית UI
- **React Router** - ניווט
- **Vite** - בילד מהיר
- **Tailwind CSS** - עיצוב מודרני
- **Lucide Icons** - אייקונים
- **Framer Motion** - אנימציות

### Tools
- **Nodemon** - Dev server עם reload אוטומטי
- **Concurrently** - הרצת Backend + Frontend במקביל
- **ESLint** - בדיקת קוד

---

## 🚀 התקנה והרצה

### דרישות מקדימות
```bash
- Node.js v20 ומעלה
- MongoDB v6 ומעלה (אופציונלי - המערכת עובדת גם בלי)
- npm או yarn
```

### התקנה מהירה

1. **שכפול הפרויקט**
```bash
git clone https://github.com/niazovmiki100-debug/-elron-diamonds-management.git
cd "ELRON DIAMONDS B"
```

2. **התקנת חבילות**
```bash
# התקנת root dependencies
npm install

# התקנת backend dependencies
cd backend
npm install

# התקנת frontend dependencies
cd ../frontend
npm install
```

3. **הגדרת משתני סביבה**
```bash
# צור קובץ backend/.env
PORT=12300
MONGODB_URI=mongodb://localhost:27017/diamond_management
JWT_SECRET=your-secret-key-change-in-production
```

4. **הרצת המערכת**
```bash
# חזור לתיקיית הראשית
cd ..

# הרץ Backend + Frontend ביחד
npm run dev
```

5. **גישה למערכת**
- **Frontend**: http://localhost:32100
- **Backend API**: http://localhost:12300/api
- **Health Check**: http://localhost:12300/api/health

---

## 📁 מבנה הפרויקט

```
ELRON DIAMONDS B/
├── backend/                  # Backend - Node.js + Express
│   ├── models/              # Mongoose Models
│   │   ├── User.js         # משתמשים ואימות
│   │   ├── Stone.js        # אבנים
│   │   ├── Worker.js       # פועלים
│   │   ├── Notification.js # התראות
│   │   ├── DeliveryCertificate.js
│   │   ├── Invoice.js
│   │   └── ...
│   ├── routes/             # API Routes
│   │   ├── auth.js        # אימות
│   │   ├── stones.js      # ניהול אבנים
│   │   ├── workers.js     # ניהול פועלים
│   │   ├── notifications.js
│   │   └── ...
│   ├── services/          # Business Logic
│   │   └── barcodeService.js
│   ├── server.js          # Entry Point
│   └── package.json
│
├── frontend/              # Frontend - React + Vite
│   ├── src/
│   │   ├── components/   # רכיבים משותפים
│   │   │   ├── Layout/
│   │   │   ├── Notifications/
│   │   │   └── Barcode/
│   │   ├── pages/       # דפי המערכת
│   │   │   ├── Auth/          # התחברות
│   │   │   ├── Dashboard/     # דשבורד
│   │   │   ├── Stones/        # ניהול אבנים
│   │   │   ├── Workers/       # ניהול פועלים
│   │   │   ├── Reports/       # דוחות
│   │   │   ├── Quality/       # איכות ותיקונים
│   │   │   ├── Gemology/      # גמולוגיה
│   │   │   └── ...
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   │   └── logo.svg      # לוגו החברה
│   ├── index.html
│   └── package.json
│
├── package.json          # Root - Scripts
├── .gitignore
└── README.md
```

---

## 🔌 תיעוד API

### Authentication

#### POST `/api/auth/register`
יצירת משתמש חדש (דרוש Admin)
```json
{
  "username": "user123",
  "email": "user@example.com",
  "password": "password123",
  "firstName": "ישראל",
  "lastName": "ישראלי",
  "role": "worker"
}
```

#### POST `/api/auth/login`
התחברות למערכת
```json
{
  "username": "admin",
  "password": "admin123"
}
```
Response:
```json
{
  "token": "eyJhbGc...",
  "refreshToken": "abc123...",
  "user": { ... }
}
```

#### GET `/api/auth/me`
קבלת פרטי משתמש מחובר
```
Headers: Authorization: Bearer <token>
```

### Stones

#### POST `/api/stones/import`
ייבוא אבנים מאקסל
```json
{
  "productionFileId": "prod-001",
  "stones": [
    {
      "serialNumber": "DIAM-001",
      "originalWeight": 1.25,
      "shape": "Round"
    }
  ]
}
```

#### POST `/api/stones/:id/return-from-worker`
החזרת אבן מפועל
```json
{
  "workerId": "worker123",
  "actualWeight": 1.18,
  "workDuration": 8.5,
  "paymentAmount": 450
}
```

#### POST `/api/stones/scan/return`
סריקת ברקוד להחזרה
```json
{
  "barcode": "DIAM-001",
  "workerId": "worker123"
}
```

### Notifications

#### GET `/api/notifications`
קבלת התראות
```
Query: ?page=1&limit=20&unreadOnly=true
```

#### PATCH `/api/notifications/:id/read`
סימון התראה כנקראה

---

## ✨ רשימת תכונות מלאה (33 שלבים)

| שלב | תיאור | סטטוס |
|-----|--------|-------|
| ✅ 1 | ייבוא אבנים מאקסל | **מיושם** |
| ✅ 2 | עדכון משקל ופיצול אבנים | **מיושם** |
| ✅ 3 | תהליך ליטוש לפי צורה | **מיושם** |
| ✅ 4 | שיוך אבנים לפועלים | **מיושם** |
| ✅ 5 | החזרת אבנים מפועל | **מיושם** ⭐ |
| ✅ 6 | מערכת ברקודים | **מיושם** |
| ✅ 7 | תיק אישי לפועל | **מיושם** |
| ✅ 8 | ניהול סטטוס אבנים | **מיושם** |
| ✅ 9 | דוחות והיסטוריה | **מיושם** ⭐ |
| ✅ 10 | גיבוי אוטומטי | **מיושם** |
| ✅ 11 | ממשק מחשב/טלפון | **מיושם** |
| ✅ 12 | מערכת התראות | **מיושם** ⭐ |
| ✅ 13 | תעודות משלוח וחיוב | **מיושם** |
| ✅ 14 | ניהול תשלומים | **מיושם** |
| ✅ 15 | רמות הרשאה | **מיושם** |
| ⏳ 16 | ניהול תהליכים | חלקי |
| ✅ 17 | אבנים פגומות | **מיושם** |
| ⏳ 19 | ארכיב היסטורי | לביצוע |
| ✅ 22 | מערכת אימות | **מיושם** ⭐ |
| ✅ 25 | חזרה על עבודה | **מיושם** ⭐ |
| ⏳ 26 | מעקב זמנים | חלקי |
| ⏳ 27 | בקרת איכות סופית | לביצוע |
| ✅ 31 | נתוני גמולוגיה | **מיושם** |
| ✅ 32 | אבנים עם לחץ פנימי | **מיושם** |
| ✅ 33 | מיתוג המערכת | **מיושם** ⭐ |

**אחוז מימוש: ~75% ✅**

---

## 📸 צילומי מסך

_(כאן תוכל להוסיף צילומי מסך של המערכת)_

---

## 🤝 תרומה לפרויקט

אם תרצה לתרום לפרויקט:

1. Fork את הפרויקט
2. צור branch חדש (`git checkout -b feature/AmazingFeature`)
3. Commit את השינויים (`git commit -m 'Add some AmazingFeature'`)
4. Push ל-branch (`git push origin feature/AmazingFeature`)
5. פתח Pull Request

---

## 📝 רישיון

MIT License - ראה קובץ LICENSE למידע נוסף

---

## 👨‍💻 מחבר

**יהלומי אלרון בע"מ**
- GitHub: [@niazovmiki100-debug](https://github.com/niazovmiki100-debug)

---

## 🎯 Roadmap - תכונות עתידיות

- [ ] מערכת דוחות מתקדמת עם גרפים
- [ ] אינטגרציה עם WhatsApp Business API
- [ ] מערכת ארכיב אוטומטית
- [ ] Dashboard אנליטי מתקדם
- [ ] אפליקציית מובייל Native
- [ ] אינטגרציה עם מדפסת ברקודים
- [ ] מערכת יבוא מ-GIA אוטומטית
- [ ] בינה מלאכותית לניבוי איכות

---

<div align="center">
  <p>נוצר עם ❤️ על ידי יהלומי אלרון</p>
  <p>© 2025 Elron Diamonds Ltd. All rights reserved.</p>
</div>
