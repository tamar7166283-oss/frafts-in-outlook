// סקריפט בדיקה לוודא שהכל מותקן נכון
const http = require('http');
const fs = require('fs');
const path = require('path');

console.log('🔍 מריץ בדיקות מערכת...\n');

// בדיקה 1: Node.js version
console.log('✓ בדיקת Node.js version:');
console.log(`  Version: ${process.version}`);
const [major] = process.version.slice(1).split('.').map(Number);
if (major >= 16) {
  console.log('  ✅ Version תקינה (16+)\n');
} else {
  console.log('  ❌ Version נמוכה מדי! דרוש Node 16+\n');
  process.exit(1);
}

// בדיקה 2: Dependencies
console.log('✓ בדיקת dependencies:');
const requiredPackages = ['express', 'multer', 'cors'];
let allInstalled = true;

requiredPackages.forEach(pkg => {
  try {
    require.resolve(pkg);
    console.log(`  ✅ ${pkg} מותקן`);
  } catch (e) {
    console.log(`  ❌ ${pkg} לא מותקן!`);
    allInstalled = false;
  }
});

if (!allInstalled) {
  console.log('\n💡 הפעל: npm install\n');
  process.exit(1);
}

console.log('  ✅ כל ה-dependencies מותקנים\n');

// בדיקה 3: תיקיות נדרשות
console.log('✓ בדיקת תיקיות:');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
  console.log('  ✅ תיקיית uploads נוצרה');
} else {
  console.log('  ✅ תיקיית uploads קיימת');
}

// בדיקה 4: בדיקת פורט
console.log('\n✓ בדיקת פורט 3000:');
const testServer = http.createServer();
testServer.listen(3000, () => {
  console.log('  ✅ פורט 3000 זמין');
  testServer.close();
  
  // בדיקה 5: בדיקת מערכת הפעלה
  console.log('\n✓ בדיקת מערכת הפעלה:');
  console.log(`  Platform: ${process.platform}`);
  
  if (process.platform === 'win32') {
    console.log('  ✅ Windows - תמיכה ב-PowerShell');
    console.log('  💡 ודא ש-Outlook מותקן');
  } else if (process.platform === 'darwin') {
    console.log('  ✅ macOS - תמיכה ב-AppleScript');
    console.log('  💡 ודא ש-Microsoft Outlook for Mac מותקן');
  } else {
    console.log('  ⚠️  Linux - תמיכה מוגבלת');
    console.log('  💡 ייתכן שתצטרך פתרון חלופי');
  }
  
  console.log('\n' + '='.repeat(50));
  console.log('✅ כל הבדיקות עברו בהצלחה!');
  console.log('🚀 אתה מוכן להריץ: npm start');
  console.log('='.repeat(50) + '\n');
});

testServer.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log('  ⚠️  פורט 3000 תפוס');
    console.log('  💡 ייתכן שהשרת כבר רץ, או שתוכנה אחרת משתמשת בפורט');
    console.log('  💡 הפתרונות:');
    console.log('     1. סגור תוכניות אחרות על פורט 3000');
    console.log('     2. שנה את הפורט ב-server.js');
  } else {
    console.log(`  ❌ שגיאה: ${err.message}`);
  }
  process.exit(1);
});