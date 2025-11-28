
Set objOutlook = CreateObject("Outlook.Application")
Set objMail = objOutlook.CreateItem(0)

' הגדרת פרטי המייל
objMail.To = "t@outlook.com"
objMail.Subject = "hyhyh"
objMail.Body = "fr"

' הוספת קובץ מצורף
objMail.Attachments.Add "C:\\תכנות\\תכנות ו\\outlook-draft-creator\\backend\\uploads\\1764189078618-×××××× ××××¨.docx"

' ✅ פתיחת החלון - Display מבטיח שהחלון נפתח!
objMail.Display

WScript.Echo "SUCCESS: Draft opened for t@outlook.com"
    