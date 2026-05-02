# Firebase Setup Guide

## 1. Configure Firebase Database Rules

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **moodmusic-d128c**
3. Click **Realtime Database** in the left sidebar
4. Click the **Rules** tab
5. Replace the rules with the content from `firebase-database-rules.json`
6. Click **Publish**

## 2. Enable Authentication Methods

1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. Enable the following:
   - ✅ **Email/Password**
   - ✅ **Google**

### For Google Sign-in:
- Add authorized domain: `localhost`
- In production, add your actual domain

## 3. Configure Authorized Domains

1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Make sure these are added:
   - `localhost`
   - Your production domain (when deploying)

## 4. Verify Database Structure

After users sign up, your database will look like this:

```
moodmusic-d128c/
├── users/
│   └── {userId}/
│       ├── email: "user@example.com"
│       ├── displayName: "User Name"
│       ├── photoURL: "https://..."
│       ├── provider: "google" or "email"
│       ├── createdAt: "2026-03-03T..."
│       ├── lastLogin: "2026-03-03T..."
│       └── verified: true
└── pendingUsers/
    └── {email_key}/
        ├── email: "user@example.com"
        ├── otp: "123456"
        ├── timestamp: 1234567890
        └── expiresAt: 1234567890
```

## 5. Test the Authentication

1. Start your server: `npm run dev`
2. Open http://localhost:8000
3. Try signing up with email or Google
4. Check Firebase Console → Realtime Database to see the stored user data
5. Check Firebase Console → Authentication to see registered users

## Current Features

✅ Google OAuth Login (stores full user profile)
✅ Email/Password Signup with OTP verification
✅ User data stored in Firebase Realtime Database
✅ Auto-redirect if already logged in
✅ Session persistence

## Troubleshooting

**Issue**: "Google Login Failed: Firebase: This operation is not supported..."
**Solution**: Make sure you're accessing via http://localhost:8000 (not file://)

**Issue**: Data not showing in database
**Solution**: Check that database rules are published and authentication is enabled

**Issue**: OTP not received for email signup
**Solution**: OTP is shown in an alert for testing. Configure EmailJS for real emails.
