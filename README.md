# 🎓 فوجي — منصة الفوج الإلكتروني

منصة ويب للفوج الإلكتروني. الحصص تفتح تلقائيًا في وقتها عبر Jitsi Meet بدون ما الأستاذ يبعث رابط كل مرة.

---

## 📁 هيكل المشروع

```
fouji/
├── backend/          ← Node.js + Express + MongoDB
│   ├── models/       ← User, Session
│   ├── routes/       ← auth, sessions, users
│   ├── middleware/   ← JWT auth
│   └── server.js
└── frontend/         ← React.js
    └── src/
        ├── pages/    ← Login, Register, StudentDashboard, TeacherDashboard, Profile
        ├── components/ ← Navbar, SessionCard
        ├── context/  ← AuthContext
        └── utils/    ← api.js, helpers.js
```

---

## ⚙️ متطلبات التثبيت

- [Node.js](https://nodejs.org) — نسخة 18 أو أحدث
- [MongoDB](https://www.mongodb.com/try/download/community) — مثبت ويشتغل محليًا
- أو استخدم [MongoDB Atlas](https://www.mongodb.com/atlas) مجانًا على السحابة

---

## 🚀 طريقة التشغيل

### 1. Backend

```bash
cd backend
npm install
```

أنشئ ملف `.env` (انسخه من `.env.example`):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/fouji
JWT_SECRET=اكتب_كلمة_سر_عشوائية_هنا
```

شغّل الخادم:
```bash
npm start
```

✅ الخادم يشتغل على: `http://localhost:5000`

---

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

✅ التطبيق يفتح على: `http://localhost:3000`

---

## 👤 كيفية الاستخدام

### الأستاذ:
1. سجّل حساب جديد — اختر "أستاذ"
2. من لوحة التحكم، اضغط "إضافة حصة جديدة"
3. أدخل المادة، الفوج، التاريخ، والوقت
4. الحصة تفتح تلقائيًا في الوقت المحدد

### الطالب:
1. سجّل حساب جديد — اختر "طالب"
2. أدخل اسم فوجك (مثال: 3AM)
3. شوف حصصك — اضغط "ادخل" على الحصة المفتوحة
4. الزر يكون معطل قبل الوقت وبعده تلقائيًا

---

## 🎥 نظام الفيديو

يستخدم المشروع **Jitsi Meet** المجاني:
- لا يحتاج سيرفر خاص
- لا يحتاج حساب
- كل حصة عندها غرفة فريدة تُنشأ تلقائيًا

---

## 🌐 النشر على الإنترنت

### Backend:
- [Railway](https://railway.app) — مجاني وسهل
- [Render](https://render.com)

### Frontend:
- [Vercel](https://vercel.com) — مجاني وسريع
- [Netlify](https://netlify.com)

### Database:
- [MongoDB Atlas](https://www.mongodb.com/atlas) — مجاني 512MB

---

## 📞 API Endpoints

| Method | Route | الوصف |
|--------|-------|--------|
| POST | /api/auth/register | تسجيل حساب جديد |
| POST | /api/auth/login | تسجيل الدخول |
| GET | /api/auth/me | بيانات المستخدم الحالي |
| GET | /api/sessions | حصص اليوم |
| GET | /api/sessions/all | كل الحصص القادمة |
| POST | /api/sessions | إضافة حصة (أستاذ فقط) |
| DELETE | /api/sessions/:id | حذف حصة (أستاذ فقط) |
