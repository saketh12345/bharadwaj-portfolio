# 📸 Bharadwaj Portfolio - Firebase Edition

A modern, premium photographer portfolio website with cloud database integration.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Firebase account (free)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Firebase Setup (Required)

**Your portfolio is now connected to Firebase!** Follow these steps:

1. **Read FIREBASE_SETUP.md** - Complete step-by-step guide (15 minutes)
2. **Update** `src/firebase/config.ts` with your Firebase credentials
3. **Test** by logging into `/admin` and adding a project

**Quick Links:**
- 📘 [Firebase Setup Guide](./FIREBASE_SETUP.md) - Detailed instructions
- ⚡ [Quick Start Guide](./QUICKSTART.md) - Fast reference  
- 📋 [Integration Summary](./FIREBASE_INTEGRATION_SUMMARY.md) - What's been done

## ✨ Features

### 🎨 Frontend
- Modern, premium design with smooth animations (GSAP)
- Responsive layout for all devices
- Smooth scrolling (Lenis)
- Interactive project galleries 
- Contact page with social links

### 🔥 Backend (Firebase)
- **Firestore Database** - Project and settings storage
- **Firebase Storage** - Image hosting with automatic compression
- **Firebase Auth** - Secure admin login
- **Real-time sync** - Changes reflect immediately

### 🛠️ Admin Panel
- Secure authentication
- Add/delete projects with cover & gallery images
- Manage contact page settings
- Upload profile photo
- Update social media links

## 📁 Project Structure

```
bharadwaj-portfolio/
├── src/
│   ├── firebase/           # Firebase services
│   ├── context/            # React contexts (Projects, Contact)
│   ├── pages/              # Main pages (Home, Projects, Contact, Admin)
│   ├── components/         # Reusable components
│   └── assets/             # Static assets
├── public/                 # Public files
├── FIREBASE_SETUP.md       # Setup guide
├── QUICKSTART.md           # Quick reference
└── README.md               # This file
```

## 🎯 Usage

### Admin Access
1. Navigate to `/admin`
2. Login with Firebase credentials
3. Use the dashboard to manage content

### Adding Projects
1. Go to Admin → Projects tab
2. Click "New Project"
3. Fill in details and upload images
4. Click "Publish Project"

### Updating Contact Info
1. Go to Admin → Settings tab
2. Update profile photo, name, description
3. Add social media links
4. Click "Save Settings"

## 🚀 Deployment

### Option 1: Firebase Hosting (Recommended)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

### Option 2: Vercel

```bash
npm install -g vercel
vercel
```

### Option 3: Netlify

Connect your GitHub repo to Netlify for automatic deployments.

## 🔧 Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

- **React** + **TypeScript** + **Vite**
- **Firebase** (Firestore, Storage, Auth)
- **GSAP** - Animations
- **Lenis** - Smooth scrolling
- **Lucide React** - Icons
- **React Router** - Routing

## 🎨 Design System

- **Fonts**: 
  - Playfair Display (Serif)
  - Inter (Sans-serif)
  - Roboto Mono (Monospace)
- **Color Scheme**: Dark mode with cream accents
- **Animations**: GSAP for premium feel

## 🔒 Security

- Admin routes protected by Firebase Auth
- Firestore security rules prevent unauthorized writes
- Storage rules require authentication for uploads
- Environment variables for sensitive data

## 📊 Firebase Limits (Free Tier)

- Firestore: 50,000 reads/day
- Storage: 5GB + 1GB/day bandwidth
- Auth: Unlimited users
- Hosting: 10GB storage

Perfect for a portfolio! Upgrade to Blaze plan for more.

## 🐛 Troubleshooting

**"Missing Firebase config"**
- Update `src/firebase/config.ts` with your credentials

**"Permission denied"**
- Check Firestore & Storage security rules

**Images not uploading**
- Verify Storage is enabled in Firebase Console
- Check browser console for errors

**More help:** See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Credits

Built with ❤️ using modern web technologies.

---

**Need help?** Check out the guides:
- [Firebase Setup Guide](./FIREBASE_SETUP.md)
- [Quick Start Guide](./QUICKSTART.md)
- [Integration Summary](./FIREBASE_INTEGRATION_SUMMARY.md)
