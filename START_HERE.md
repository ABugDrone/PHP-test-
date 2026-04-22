# 🚀 START HERE - Apex Real Estate

## Welcome! Your website is ready. Here's how to see it:

---

## ⚡ Quick Start (30 seconds)

### Step 1: Open Terminal
Open your terminal/command prompt in this directory.

### Step 2: Navigate to Frontend
```bash
cd apex-real-estate
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open Browser
Go to: **http://localhost:3000**

---

## 🎉 That's It!

You should now see your beautiful liquid glass real estate website!

---

## 📱 What You'll See

1. **Animated Background** - Floating orbs with gradient
2. **Business Showcase** - Apex Real Estate branding
3. **Booking Form** - 6 fields with validation
4. **Social Links** - Facebook and WhatsApp buttons

---

## 🧪 Test the Form

1. Fill in your name
2. Enter a Nigerian phone number (e.g., +2347012345678)
3. Select "Adamawa" from State dropdown
4. Select "Yola North" from LGA dropdown
5. Pick a future date
6. Pick a time between 8 AM - 6 PM
7. Click "Book Appointment via WhatsApp"
8. WhatsApp should open with pre-filled message!

---

## 🎨 Customize Your Site

### Change WhatsApp Number
File: `apex-real-estate/app/components/AppointmentForm.tsx`
Line: ~60
```typescript
const whatsappUrl = `https://wa.me/YOUR_NUMBER?text=${encodeURIComponent(message)}`;
```

### Add More States/LGAs
File: `apex-real-estate/app/data/nigeria.ts`
```typescript
export const STATES_LGA: Record<string, string[]> = {
  'Adamawa': ['Yola North', 'Yola South', 'Girei'],
  'YourState': ['LGA1', 'LGA2', 'LGA3'],
};
```

### Change Colors
File: `apex-real-estate/tailwind.config.ts`
```typescript
colors: {
  "wa-green": "#25D366",
  "apex-blue": "#YOUR_COLOR",
  "apex-teal": "#YOUR_COLOR",
}
```

### Update Business Info
File: `apex-real-estate/app/components/BusinessShowcase.tsx`
Edit the text and descriptions.

---

## 🌐 Deploy to Production

### Option 1: Vercel (Recommended - FREE)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
cd apex-real-estate
vercel
```

3. Follow prompts
4. Your site will be live at: `https://your-project.vercel.app`

### Option 2: Vercel Dashboard

1. Go to https://vercel.com
2. Sign up/login
3. Click "New Project"
4. Import from GitHub (push your code first)
5. Deploy!

---

## 📚 Need More Help?

Check these files:
- `QUICKSTART.md` - 5-minute guide
- `PROJECT_SETUP.md` - Detailed setup
- `DEPLOYMENT.md` - Deploy to production
- `FEATURES_SHOWCASE.md` - See what's included
- `README.md` - Project overview

---

## 🐛 Troubleshooting

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
```
Then open: http://localhost:3001

### "Command not found: npm"
You need to install Node.js first:
- Download from: https://nodejs.org
- Install and restart terminal

### "Module not found"
```bash
cd apex-real-estate
npm install
npm run dev
```

### Build Errors
```bash
cd apex-real-estate
rm -rf .next node_modules
npm install
npm run dev
```

---

## ✅ Checklist

Before deploying, make sure:
- [ ] Tested form locally
- [ ] WhatsApp link works
- [ ] Mobile responsive (test on phone)
- [ ] Updated business information
- [ ] Changed WhatsApp number (if needed)
- [ ] Added your states/LGAs (if needed)
- [ ] Customized colors (if needed)

---

## 📞 Your Business Info

**Company:** Apex Real Estate  
**Location:** Bekaji, Yola Adamawa State, Nigeria  
**WhatsApp:** +234 706 053 9956  
**Facebook:** https://www.facebook.com/profile.php?id=61577054956406

---

## 🎯 What's Next?

1. ✅ Run locally (you're here!)
2. ⏳ Test all features
3. ⏳ Customize content
4. ⏳ Deploy to Vercel
5. ⏳ Share with customers!

---

## 💡 Pro Tips

1. **Test on Mobile** - Most Nigerian users are on mobile
2. **Check WhatsApp** - Make sure the message format is correct
3. **Fast Loading** - The site is optimized for slow connections
4. **No Login Required** - Users can book immediately
5. **Direct Communication** - WhatsApp integration is instant

---

## 🎉 You're Ready!

Your professional real estate website is complete and ready to launch.

Just run:
```bash
cd apex-real-estate
npm run dev
```

And open: **http://localhost:3000**

Enjoy your beautiful new website! 🏡✨

---

**Questions? Check the documentation files or contact support.**
