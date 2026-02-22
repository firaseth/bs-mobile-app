# 🔧 B&S App - Troubleshooting Cheat Sheet

## 🚨 Quick Fixes (Try These First!)

### 1. The Universal Fix
```bash
# Stop the server (Ctrl+C or Cmd+C)
npm install
npx expo start -c
```
**Fixes:** 90% of all issues

### 2. The Reload Fix
```bash
# In terminal, press: r
```
**Fixes:** UI glitches, old code showing

### 3. The Tunnel Fix
```bash
npx expo start --tunnel
```
**Fixes:** QR code not working, network issues

---

## 📱 Phone Issues

### ❌ QR Code Not Working

**Solution 1: Check WiFi**
- Phone WiFi: Settings → WiFi → Note the network name
- Computer WiFi: Check you're on THE SAME network
- Both must be identical!

**Solution 2: Use Tunnel**
```bash
npx expo start --tunnel
```

**Solution 3: Manual Entry**
1. Look at terminal, find: `exp://192.168.x.x:19000`
2. Open Expo Go
3. Tap "Enter URL manually"
4. Type the URL
5. Press Connect

---

### ❌ App Crashes on Phone

**Solution 1: Clear Expo Go Cache**
- Shake phone while app is open
- Tap "Reload"

**Solution 2: Reinstall Expo Go**
- Delete Expo Go from phone
- Reinstall from store
- Scan QR code again

**Solution 3: Clear Project Cache**
```bash
npx expo start -c
```

---

### ❌ Red Error Screen

**Error: "Unable to resolve module"**
```bash
npm install
npx expo start -c
```

**Error: "Cannot find module 'expo-linear-gradient'"**
```bash
npx expo install expo-linear-gradient
```

**Error: "Module not found: Can't resolve 'react'"**
```bash
npm install react react-native
```

---

## 💻 Computer Issues

### ❌ Terminal Says "command not found: expo"

**Solution 1: Reinstall Expo CLI**
```bash
npm install -g expo-cli
```

**Solution 2: Check Node.js**
```bash
node --version
```
If error → Reinstall Node.js from nodejs.org

**Solution 3: Use npx**
```bash
npx expo start
```

---

### ❌ Terminal Says "npm not found"

**Solution: Reinstall Node.js**
1. Go to https://nodejs.org
2. Download LTS version
3. Install
4. Restart terminal
5. Try again

---

### ❌ Port Already in Use

**Error:** "Port 19000 is already in use"

**Solution 1: Kill the Process**
```bash
# Windows
netstat -ano | findstr :19000
taskkill /PID [number] /F

# Mac/Linux
lsof -ti:19000 | xargs kill
```

**Solution 2: Use Different Port**
```bash
npx expo start --port 19001
```

---

### ❌ Metro Bundler Errors

**Error:** "Metro bundler has encountered an error"

**Solution:**
```bash
# Stop server
Ctrl+C or Cmd+C

# Clear watchman (if on Mac)
watchman watch-del-all

# Clear metro cache
npx expo start -c

# If still failing
rm -rf node_modules
npm install
npx expo start -c
```

---

## 📦 Installation Issues

### ❌ npm install Fails

**Solution 1: Clear npm Cache**
```bash
npm cache clean --force
npm install
```

**Solution 2: Delete and Reinstall**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

**Solution 3: Check Internet**
- Make sure you have stable internet
- Try different network
- Disable VPN if active

---

### ❌ "EACCES" Permission Error

**Mac/Linux Solution:**
```bash
sudo npm install -g expo-cli
```

**Windows Solution:**
1. Right-click Command Prompt
2. Choose "Run as Administrator"
3. Try command again

---

## 🎨 Visual Issues

### ❌ UI Looks Broken/Misaligned

**Solution 1: Check Code**
- Make sure you copied ALL code from bs-mobile-app.js
- No extra characters at start/end
- File encoding is UTF-8

**Solution 2: Reload**
```bash
Press 'r' in terminal
```

**Solution 3: Check Dependencies**
```bash
npm install expo-linear-gradient
```

---

### ❌ Fonts Look Wrong

**Solution:**
```bash
npx expo install expo-font
```
Add to App.js if needed

---

### ❌ Icons Not Showing

**Solution:**
The app uses emoji icons (🎧, 📦, etc.)
- These should work on all phones
- If not showing: Update phone OS

---

## 🔄 State/Data Issues

### ❌ Cart Not Working

**Solution:**
- Check you're using the correct version of App.js
- Look for useState declarations
- Reload app with 'r'

---

### ❌ Navigation Broken

**Solution:**
```bash
# Make sure you have:
npx expo install react-native-gesture-handler react-native-reanimated
```

---

## 🌐 Network Issues

### ❌ "Network request failed"

**Solution 1: Check Firewall**
- Windows: Allow Node.js through firewall
- Mac: System Preferences → Security → Allow

**Solution 2: Try Tunnel Mode**
```bash
npx expo start --tunnel
```

**Solution 3: Check Antivirus**
- Temporarily disable antivirus
- Test if app works
- Add exception for Node.js/Expo

---

### ❌ Slow Loading

**Solution 1: Clear Cache**
```bash
npx expo start -c
```

**Solution 2: Close Other Apps**
- Close heavy apps on phone
- Close unused tabs on computer

**Solution 3: Check Network**
- Move closer to WiFi router
- Restart router
- Use ethernet cable on computer

---

## 🆘 Nuclear Options (Last Resort!)

### Option 1: Fresh Start
```bash
# In project folder
rm -rf node_modules
rm package-lock.json
npm install
npx expo start -c
```

### Option 2: Complete Reinstall
```bash
# Delete BSApp folder
# Start from Step 3 of setup guide
# Create new project
# Copy files again
```

### Option 3: System Restart
```bash
# Close everything
# Restart computer
# Restart phone
# Start fresh
```

---

## 📞 Getting More Help

### Search Pattern:
```
"expo [your error message]"
"react native [your problem]"
```

### Useful Resources:
- Expo Docs: https://docs.expo.dev
- Expo Forums: https://forums.expo.dev
- Stack Overflow: Tag "expo" or "react-native"

### Before Asking for Help:
1. Copy the FULL error message
2. Note what you were doing
3. List what you've tried
4. Share your package.json
5. Share relevant code snippet

---

## ✅ Prevention Tips

### Daily Best Practices:
1. Always `npm install` after pulling new code
2. Clear cache when switching branches
3. Keep Expo CLI updated: `npm install -g expo-cli`
4. Don't modify node_modules manually
5. Commit working code before experimenting

### Before Each Session:
```bash
cd Desktop/BSApp
git pull               # If using git
npm install            # Install any new packages
npx expo start         # Start fresh
```

---

## 🎯 Error Message Decoder

| Error | Meaning | Fix |
|-------|---------|-----|
| ENOENT | File not found | Check file path |
| EACCES | Permission denied | Use sudo (Mac) or admin (Windows) |
| EADDRINUSE | Port busy | Kill process or change port |
| MODULE_NOT_FOUND | Missing package | Run npm install |
| SyntaxError | Code typo | Check code for errors |
| TypeError | Wrong data type | Check variable types |

---

## 📱 Phone-Specific Issues

### iPhone Specific:
- **"Unable to connect"**: Check if both on same WiFi
- **Keeps crashing**: Update iOS to latest version
- **Blank screen**: Wait 60 seconds for first load

### Android Specific:
- **"Connection refused"**: Enable USB debugging
- **App closes**: Check phone storage (need 1GB free)
- **Slow performance**: Close background apps

---

## 🔍 Debug Mode

### Enable Developer Menu:
- **iOS**: Shake phone or Cmd+D in simulator
- **Android**: Shake phone or Ctrl+M

### Options in Menu:
- **Reload**: Refresh the app
- **Debug Remote JS**: Use Chrome debugger
- **Toggle Inspector**: Inspect UI elements
- **Show Perf Monitor**: See performance stats

---

**Remember: Most issues are solved by:**
1. `npm install`
2. `npx expo start -c`
3. Same WiFi network
4. Reload with 'r'

**When in doubt, start fresh! 🔄**
