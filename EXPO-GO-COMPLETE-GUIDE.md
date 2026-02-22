# 📱 Complete Guide: Build & Test B&S App with Expo Go

## 🎯 What You'll Achieve
By the end of this guide, your B&S app will be running on your actual phone! No coding experience needed - just follow each step.

---

## ⚡ STEP 1: Check Your Computer Setup

### Option A: Windows Users
1. Open **Command Prompt** (search "cmd" in Windows)
2. Type this and press Enter:
   ```bash
   node --version
   ```
3. **If you see a version number (like v18.0.0)** → Great! Skip to Step 2
4. **If you get an error** → Continue below:

#### Install Node.js (Windows)
1. Go to https://nodejs.org
2. Click the **green button** that says "LTS" (left side)
3. Download and run the installer
4. Click "Next" through all steps (keep defaults)
5. Restart Command Prompt and try `node --version` again

### Option B: Mac Users
1. Open **Terminal** (press Cmd+Space, type "Terminal")
2. Type this and press Enter:
   ```bash
   node --version
   ```
3. **If you see a version number** → Great! Skip to Step 2
4. **If you get an error** → Continue below:

#### Install Node.js (Mac)
1. Go to https://nodejs.org
2. Click the **green button** that says "LTS"
3. Download and run the installer
4. Follow the installation wizard
5. Restart Terminal and try `node --version` again

---

## ⚡ STEP 2: Install Expo CLI

### What is Expo CLI?
It's a tool that helps you create and run mobile apps easily.

### How to Install:
Open Command Prompt (Windows) or Terminal (Mac) and type:

```bash
npm install -g expo-cli
```

**Wait 1-2 minutes** for it to finish. You'll see lots of text scrolling - that's normal!

### Verify it worked:
```bash
expo --version
```

**Expected result:** You should see a version number (like 6.3.0)

---

## ⚡ STEP 3: Create Your App Project

### Create a folder for your project:

**Windows:**
```bash
cd Desktop
mkdir BSApp
cd BSApp
```

**Mac:**
```bash
cd ~/Desktop
mkdir BSApp
cd BSApp
```

### Initialize Expo project:
```bash
npx create-expo-app@latest . --template blank
```

**What this does:** Creates a new mobile app project in the current folder

**Time:** 1-2 minutes. You'll see a progress bar.

---

## ⚡ STEP 4: Set Up Your B&S App Files

### Step 4.1: Open the project folder
**Windows:** Open File Explorer → Desktop → BSApp
**Mac:** Open Finder → Desktop → BSApp

### Step 4.2: Replace App.js
1. Find the file named `App.js` in your BSApp folder
2. **Delete it** or rename it to `App.old.js`
3. Create a new file named `App.js`
4. Open the file `bs-mobile-app.js` that I gave you
5. **Copy ALL the code** from `bs-mobile-app.js`
6. **Paste it** into your new `App.js`
7. Save the file

### Step 4.3: Update package.json
1. Find the file named `package.json` in your BSApp folder
2. Open it with any text editor (Notepad on Windows, TextEdit on Mac)
3. Find the section that says `"dependencies":`
4. Make sure it looks like this:

```json
"dependencies": {
  "expo": "~50.0.0",
  "expo-status-bar": "~1.11.1",
  "react": "18.2.0",
  "react-native": "0.73.0",
  "expo-linear-gradient": "~13.0.2"
}
```

5. Save the file

---

## ⚡ STEP 5: Install Required Packages

Go back to Command Prompt/Terminal (make sure you're still in the BSApp folder) and type:

```bash
npm install
```

**What this does:** Installs all the tools your app needs to run

**Time:** 2-3 minutes

**Expected result:** You'll see a progress bar, then "added X packages"

---

## ⚡ STEP 6: Install Expo Go on Your Phone

### For iPhone:
1. Open the **App Store**
2. Search for **"Expo Go"**
3. Install the app (it's free!)
4. Open Expo Go after installation

### For Android:
1. Open **Google Play Store**
2. Search for **"Expo Go"**
3. Install the app (it's free!)
4. Open Expo Go after installation

---

## ⚡ STEP 7: Start Your App!

### Step 7.1: Make sure phone and computer are on the SAME WiFi network
- Check your phone's WiFi settings
- Check your computer's WiFi settings
- They MUST be connected to the same network

### Step 7.2: Start the development server
In Command Prompt/Terminal, type:

```bash
npx expo start
```

**What happens:**
- A QR code will appear in your terminal
- A browser window might open (you can close it)
- You'll see options like "Press a for Android emulator"

### Step 7.3: Connect your phone

**For iPhone:**
1. Open **Camera app** (not Expo Go yet)
2. Point it at the QR code in your terminal
3. A notification will pop up → Tap it
4. It will open Expo Go automatically
5. Your app starts loading! (wait 30-60 seconds)

**For Android:**
1. Open **Expo Go app**
2. Tap "Scan QR Code"
3. Point camera at the QR code in your terminal
4. Your app starts loading! (wait 30-60 seconds)

---

## 🎉 STEP 8: Test Your App!

### What you should see:
1. **First Screen:** B&S logo with two cards:
   - "I'm a Seller" (yellow/gold)
   - "I'm a Buyer" (blue)

2. **Tap "I'm a Seller":** 
   - Dashboard with revenue stats
   - Recent orders
   - Add product button

3. **Go back and tap "I'm a Buyer":**
   - Marketplace with products
   - Search bar at top
   - Product grid with Add buttons

### Try these features:
✅ Tap different products
✅ Use the search bar
✅ Try the category filters
✅ Navigate with bottom tabs
✅ Test the shopping cart (tap cart icon)

---

## 🔧 Common Issues & Solutions

### Issue 1: "Cannot find module 'expo-linear-gradient'"
**Solution:**
```bash
npx expo install expo-linear-gradient
```
Then press 'r' in the terminal to reload

### Issue 2: Red screen with errors on phone
**Solution:**
1. In terminal, press 'r' to reload
2. If that doesn't work, close Expo Go and restart it
3. If still failing, run:
   ```bash
   npm install
   npx expo start -c
   ```

### Issue 3: QR code not working
**Solutions:**
- Make sure phone and computer are on same WiFi
- Try running: `npx expo start --tunnel`
- Or manually enter the URL shown in terminal into Expo Go

### Issue 4: App loads but looks broken
**Solution:**
- Make sure you copied ALL the code from bs-mobile-app.js
- Check that App.js doesn't have any extra text at top/bottom
- Press 'r' in terminal to reload

### Issue 5: "Metro Bundler error"
**Solution:**
```bash
# Stop the server (Ctrl+C or Cmd+C)
# Clear cache and restart
npx expo start -c
```

---

## 📝 Quick Command Reference

### Start the app:
```bash
npx expo start
```

### Start with tunnel (if QR doesn't work):
```bash
npx expo start --tunnel
```

### Reload the app:
Press **'r'** in the terminal

### Clear cache and restart:
```bash
npx expo start -c
```

### Stop the server:
Press **Ctrl+C** (Windows) or **Cmd+C** (Mac)

---

## 🎯 What to Do After Testing

### Option 1: Make Changes
1. Edit `App.js` in your text editor
2. Save the file
3. Press 'r' in terminal to reload
4. Changes appear on your phone instantly!

### Option 2: Share with Friends
1. Your app is running as long as your computer is on
2. Friends on the same WiFi can scan the QR code too
3. They'll see your app on their phones!

### Option 3: Build Standalone App (Advanced)
When you're ready to create an actual .apk (Android) or .ipa (iOS) file:
```bash
eas build --platform android
# or
eas build --platform ios
```
(This requires an Expo account - free to create)

---

## 📱 Daily Development Workflow

### Starting your work session:
1. Open Terminal/Command Prompt
2. Navigate to your project:
   ```bash
   cd Desktop/BSApp
   ```
3. Start Expo:
   ```bash
   npx expo start
   ```
4. Scan QR code with your phone

### Making changes:
1. Edit files on your computer
2. Save
3. Press 'r' in terminal OR shake your phone
4. See changes instantly!

### Ending your work session:
1. Press Ctrl+C (or Cmd+C) in terminal
2. Close Expo Go on your phone

---

## 🎓 Next Steps - Customization Guide

### Change App Name:
1. Open `app.json`
2. Change `"name": "BSApp"` to your desired name
3. Change `"slug": "BSApp"` to match

### Change App Colors:
In `App.js`, find these gradient definitions and modify the color codes:
```javascript
// Yellow/Gold gradient
colors={['#fbbf24', '#f59e0b']}

// Blue gradient
colors={['#0ea5e9', '#0284c7']}
```

### Add More Products:
Find the `products` array in App.js and add new items:
```javascript
{ 
  id: 9, 
  name: 'Your Product', 
  price: 99, 
  category: 'Electronics', 
  stock: 50, 
  image: '📱', 
  seller: 'Your Store', 
  rating: 4.9, 
  reviews: 100, 
  desc: 'Amazing product' 
}
```

---

## 💡 Pro Tips

### Tip 1: Shake to Debug
Shake your phone while app is running → Opens developer menu

### Tip 2: Fast Refresh
Most changes auto-reload. If not, press 'r' in terminal

### Tip 3: View Logs
Errors appear in terminal. Always check terminal if something breaks

### Tip 4: Test on Multiple Devices
Install Expo Go on multiple phones and scan the same QR code!

### Tip 5: Work Offline
Once loaded, many features work without internet (data persists)

---

## 📞 Getting Help

### If you're stuck:
1. Check the error message in terminal carefully
2. Google the error message
3. Visit https://docs.expo.dev
4. Check Expo forums: https://forums.expo.dev

### Common error keywords to search:
- "expo module not found"
- "metro bundler error"
- "expo go connection failed"

---

## ✅ Checklist - Did Everything Work?

- [ ] Node.js installed and verified
- [ ] Expo CLI installed
- [ ] Project created in BSApp folder
- [ ] App.js replaced with B&S code
- [ ] Dependencies installed with npm install
- [ ] Expo Go installed on phone
- [ ] Development server started successfully
- [ ] QR code appeared
- [ ] Phone and computer on same WiFi
- [ ] App loaded on phone
- [ ] Can see B&S role selection screen
- [ ] Can navigate between Seller and Buyer modes
- [ ] All features work (cart, products, etc.)

---

## 🎉 Congratulations!

You've successfully:
✅ Set up a complete mobile development environment
✅ Built your first mobile app
✅ Tested it on a real device
✅ Learned the development workflow

**Your B&S app is now live on your phone!** 🚀

---

## 📋 Summary of Commands (Copy This!)

```bash
# Setup (one time)
npm install -g expo-cli

# Create project (one time)
cd Desktop
mkdir BSApp
cd BSApp
npx create-expo-app@latest . --template blank
npm install

# Daily workflow
cd Desktop/BSApp
npx expo start
# Scan QR code
# Press 'r' to reload
# Press Ctrl+C to stop

# Troubleshooting
npx expo start -c          # Clear cache
npx expo start --tunnel    # Use tunnel mode
npm install               # Reinstall dependencies
```

---

**Need help? Take a screenshot of any error and I can help you fix it!** 🛠️
