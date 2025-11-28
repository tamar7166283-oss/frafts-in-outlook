
Set objOutlook = CreateObject("Outlook.Application")
Set objMail = objOutlook.CreateItem(0)

' הגדרת פרטי המייל
objMail.To = "a@outlook.com"
objMail.Subject = "כגכג"
objMail.Body = "huhu"

' הוספת קובץ מצורף
objMail.Attachments.Add "C:\\תכנות\\תכנות ו\\outlook-draft-creator\\backend\\uploads\\1764189022321-1×××× ××××¢ ×××ª ×ª×©×¤×.docx"

' ✅ פתיחת החלון - Display מבטיח שהחלון נפתח!
objMail.Display

WScript.Echo "SUCCESS: Draft opened for a@outlook.com"
    