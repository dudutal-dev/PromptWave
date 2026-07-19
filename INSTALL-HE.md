# התקנת PromptWave כאפליקציה

## התקנה מהדפדפן

### iPhone / iPad
1. העלו את התיקייה לשרת HTTPS.
2. פתחו את הקישור ב-Safari.
3. לחצו שיתוף.
4. בחרו "הוסף למסך הבית".
5. אשרו.

### Android
1. פתחו את האתר ב-Chrome.
2. לחצו על תפריט שלוש הנקודות.
3. בחרו "התקנת אפליקציה".
4. אשרו.

### Windows
1. פתחו ב-Edge או Chrome.
2. לחצו על סמל ההתקנה בשורת הכתובת.
3. אשרו.

### macOS
ב-Safari: File → Add to Dock.
ב-Chrome: לחצו על סמל ההתקנה בשורת הכתובת.

## בניית Android מקורי

נדרשים Node.js ו-Android Studio.

```bash
npm install
npm run cap:add:android
npm run cap:sync
npm run cap:open:android
```

ב-Android Studio:
1. המתינו לסיום Gradle Sync.
2. חברו מכשיר או הפעילו Emulator.
3. לחצו Run.
4. להפקת APK: Build → Generate App Bundles or APKs.

## בניית iOS מקורי

נדרשים Mac, Xcode וחשבון Apple Developer להפצה בחנות.

```bash
npm install
npm run cap:add:ios
npm run cap:sync
npm run cap:open:ios
```

ב-Xcode:
1. בחרו Team תחת Signing & Capabilities.
2. חברו iPhone או בחרו Simulator.
3. לחצו Run.
4. להפצה: Product → Archive.

## אחרי שינוי בקוד

```bash
npm run cap:sync
```

לאחר מכן פתחו שוב Android Studio או Xcode ובנו מחדש.
