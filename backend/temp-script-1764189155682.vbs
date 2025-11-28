
Set objOutlook = CreateObject("Outlook.Application")
Set objMail = objOutlook.CreateItem(0)

' הגדרת פרטי המייל
objMail.To = "t@toutlook.com"
objMail.Subject = "fr"
objMail.Body = "d"

' הוספת קובץ מצורף
objMail.Attachments.Add "C:\\תכנות\\תכנות ו\\outlook-draft-creator\\backend\\uploads\\1764189155668-××××¡ ×§×¨×.docx"

' ✅ פתיחת החלון - Display מבטיח שהחלון נפתח!
objMail.Display

WScript.Echo "SUCCESS: Draft opened for t@toutlook.com"
    