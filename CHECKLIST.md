# 🎯 Firebase Setup Checklist

Use this checklist to ensure everything is set up correctly.

## ☐ Step 1: Firebase Project Setup

- [ ] Created Firebase project at https://console.firebase.google.com/
- [ ] Enabled Firestore Database
- [ ] Published Firestore security rules
- [ ] Enabled Firebase Storage
- [ ] Published Storage security rules
- [ ] Enabled Authentication (Email/Password provider)
- [ ] Created admin user in Authentication

## ☐ Step 2: Configuration

- [ ] Copied Firebase config from Firebase Console
- [ ] Updated `src/firebase/config.ts` with real values
  - OR -
- [ ] Created `.env` file with Firebase credentials

## ☐ Step 3: Testing

### Admin Panel
- [ ] Can access `/admin` page
- [ ] Can login with Firebase credentials
- [ ] Login shows correct user state

### Projects
- [ ] Can add new project with images
- [ ] Images upload successfully to Firebase Storage
- [ ] Project appears in Firestore Database
- [ ] Project appears on `/projects` page
- [ ] Can delete project
- [ ] Project removed from Firestore

### Settings
- [ ] Can access Settings tab in admin
- [ ] Can upload profile photo
- [ ] Can update name and description
- [ ] Can update social links
- [ ] Changes save to Firestore
- [ ] Changes appear on `/contact` page

## ☐ Step 4: Verification

### Firebase Console Checks
- [ ] `projects` collection exists in Firestore
- [ ] `settings/contact` document exists in Firestore
- [ ] Images visible in Storage under `projects/` folder
- [ ] Profile photo in Storage under `contact/` folder

### Website Checks
- [ ] Projects page loads without errors
- [ ] Contact page shows updated information
- [ ] Images load correctly (not broken links)
- [ ] No console errors

## ☐ Step 5: Production Ready (Optional)

- [ ] Tested on different browsers
- [ ] Tested on mobile devices
- [ ] Optimized images are loading
- [ ] All social links work
- [ ] Ready to deploy

## 🚀 Deployment Checklist (When Ready)

### Firebase Hosting
- [ ] Installed `firebase-tools` globally
- [ ] Ran `firebase login`
- [ ] Ran `firebase init hosting`
- [ ] Built production bundle (`npm run build`)
- [ ] Deployed (`firebase deploy`)
- [ ] Verified live site works

### Vercel/Netlify
- [ ] Connected GitHub repository
- [ ] Added environment variables
- [ ] Deployed successfully
- [ ] Custom domain configured (if applicable)

## ❌ Common Issues

If something isn't working, check:

- [ ] Firebase config is correct (no "YOUR_API_KEY" placeholders)
- [ ] All Firebase services are enabled
- [ ] Security rules are published
- [ ] Admin user exists in Authentication
- [ ] Dev server was restarted after Firebase setup
- [ ] Browser console shows no errors
- [ ] Network tab shows Firebase requests succeeding

## 📚 Resources

- Firebase Setup: `FIREBASE_SETUP.md`
- Quick Start: `QUICKSTART.md`
- Integration Summary: `FIREBASE_INTEGRATION_SUMMARY.md`
- Main README: `README.md`

---

**✅ Once all checkboxes are complete, your portfolio is ready to go live!**
