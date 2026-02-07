# Firebase Setup Guide

This guide will help you set up Firebase for your portfolio website.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name: `bharadwaj-portfolio` (or your preferred name)
4. Disable Google Analytics (optional for portfolio)
5. Click **"Create project"**

## Step 2: Register Your Web App

1. In your Firebase project, click the **web icon** (`</>`) to add a web app
2. Enter app nickname: `Portfolio Website`
3. Click **"Register app"**
4. **COPY THE CONFIG OBJECT** - you'll need this in Step 5

## Step 3: Enable Firestore Database

1. In the left sidebar, click **"Firestore Database"**
2. Click **"Create database"**
3. Select **"Start in production mode"** (we'll update rules later)
4. Choose a location closest to you (e.g., `asia-south1` for India)
5. Click **"Enable"**

### Update Firestore Security Rules

After creating the database:
1. Go to **"Firestore Database" > "Rules"**
2. Replace the rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read projects and contact settings
    match /projects/{project} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    match /settings/{setting} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

## Step 4: Enable Firebase Storage

1. In the left sidebar, click **"Storage"**
2. Click **"Get started"**
3. Click **"Next"** on security rules (we'll update later)
4. Choose the same location as Firestore
5. Click **"Done"**

### Update Storage Security Rules

1. Go to **"Storage" > "Rules"**
2. Replace the rules with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

3. Click **"Publish"**

## Step 5: Enable Firebase Authentication

1. In the left sidebar, click **"Authentication"**
2. Click **"Get started"**
3. Click on **"Email/Password"** provider
4. Enable **"Email/Password"**
5. Click **"Save"**

### Create Admin User

1. Click on the **"Users"** tab
2. Click **"Add user"**
3. Enter:
   - **Email**: `admin@bharadwaj.com` (or your email)
   - **Password**: Create a strong password (save it somewhere safe!)
4. Click **"Add user"**

## Step 6: Update Your Firebase Config

1. Open `src/firebase/config.ts`
2. Replace the placeholder config with your Firebase config from Step 2:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Step 7: Update Admin Login

Open `src/pages/Admin.tsx` and find the login handler. Update it to use Firebase Authentication:

Replace the hardcoded login logic:
```typescript
if (username === 'admin' && password === 'photo123') {
```

With Firebase authentication (already prepared in the code):
```typescript
import { loginWithEmail } from '../firebase/authService';

const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    setLoading(true);
    await loginWithEmail(username, password);
    setIsLoggedIn(true);
  } catch (error: any) {
    alert(error.message || 'Invalid credentials');
  } finally {
    setLoading(false);
  }
};
```

## Step 8: Test Your Setup

1. **Start your dev server**: `npm run dev`
2. **Go to Admin page**: `http://localhost:5173/admin`
3. **Login** with the email and password you created in Step 5
4. **Add a test project** with images
5. **Check Firebase Console**:
   - Go to **Firestore Database** - you should see a new `projects` collection
   - Go to **Storage** - you should see uploaded images in the `projects/` folder

## Step 9: Test Contact Settings

1. In the admin panel, click the **"Settings"** tab
2. Update contact information
3. Upload a profile photo
4. Click **"Save Settings"**
5. Go to the **Contact page** to verify changes
6. Check **Firestore Database** for the `settings/contact` document

## Troubleshooting

### Error: "Missing or insufficient permissions"
- Check your Firestore and Storage security rules
- Make sure you're logged in when adding/editing content

### Error: "Firebase: Error (auth/invalid-email)"
- Make sure you're using a valid email format for login

### Images not uploading
- Check your Storage security rules
- Check browser console for specific error messages
- Ensure your Firebase project has billing enabled (free tier is fine)

### Connection refused
- Make sure your Firebase config is correct
- Check if all Firebase services are enabled

## What's Changed?

✅ **Projects** are now stored in Firestore Database
✅ **Images** are now stored in Firebase Storage
✅ **Contact Settings** are now stored in Firestore
✅ **Admin Authentication** uses Firebase Auth
✅ **No more localStorage** - everything is in the cloud!

## Next Steps

Once everything is working:
1. Consider deploying to Firebase Hosting (see DEPLOYMENT.md)
2. Set up custom domain
3. Monitor usage in Firebase Console
4. Backup your data regularly

---

**Need help?** Check the [Firebase Documentation](https://firebase.google.com/docs)
