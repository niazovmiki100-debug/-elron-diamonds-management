# 🗄️ הדרכה להתקנת MongoDB

## אופציה 1: MongoDB Community Edition (מקומי)

### Windows:

1. **הורד MongoDB:**
   - גש ל: https://www.mongodb.com/try/download/community
   - בחר Windows
   - הורד את ה-MSI

2. **התקן:**
   ```
   - הרץ את קובץ ההתקנה
   - בחר "Complete Installation"
   - סמן "Install MongoDB as a Service"
   - השאר את כל ברירות המחדל
   ```

3. **בדוק שהשירות רץ:**
   ```powershell
   # בטרמינל PowerShell
   Get-Service MongoDB
   
   # אם לא רץ, הפעל:
   Start-Service MongoDB
   ```

4. **אפשר גישה:**
   - MongoDB ירוץ על `localhost:27017`
   - המערכת תתחבר אוטומטית

---

## אופציה 2: MongoDB Atlas (ענן - חינם)

1. **צור חשבון:**
   - גש ל: https://www.mongodb.com/cloud/atlas/register
   - הירשם בחינם

2. **צור Cluster:**
   - בחר "Create Free Cluster"
   - בחר Region קרוב (לדוגמה: Frankfurt)
   - לחץ "Create Cluster"

3. **הגדר גישה:**
   - לחץ "Database Access" → "Add New Database User"
   - שם משתמש: `elron_admin`
   - סיסמה: צור סיסמה חזקה
   - תפקיד: "Atlas Admin"

4. **הגדר IP Whitelist:**
   - לחץ "Network Access" → "Add IP Address"
   - לחץ "Allow Access from Anywhere" (0.0.0.0/0)

5. **קבל Connection String:**
   - לחץ "Connect" → "Connect your application"
   - העתק את ה-URI
   - דוגמה: `mongodb+srv://elron_admin:PASSWORD@cluster0.xxxxx.mongodb.net/`

6. **הגדר בפרויקט:**
   ```bash
   # צור קובץ backend/.env
   MONGODB_URI=mongodb+srv://elron_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/diamond_management
   PORT=12300
   JWT_SECRET=your-super-secret-key-change-this
   ```

---

## אופציה 3: המשך בלי MongoDB (Demo Mode)

המערכת תעבוד בלי MongoDB אבל בלי שמירת נתונים אמיתית.
הנתונים יהיו mock data בלבד.

---

## בדיקת חיבור

```bash
# בטרמינל
cd backend
node -e "require('mongoose').connect('mongodb://localhost:27017/test').then(() => console.log('✅ Connected!')).catch(err => console.log('❌ Failed:', err.message))"
```

---

## שגיאות נפוצות

### שגיאה: `ECONNREFUSED ::1:27017`
**פתרון:** MongoDB לא רץ. הפעל את השירות:
```powershell
Start-Service MongoDB
```

### שגיאה: `Authentication failed`
**פתרון:** בדוק username/password ב-`.env`

### שגיאה: `Network timeout`
**פתרון:** בדוק IP Whitelist ב-Atlas

---

## המלצה:

**לפיתוח מקומי:** התקן MongoDB Community  
**לייצור/שיתוף:** השתמש ב-MongoDB Atlas (חינם עד 512MB)

