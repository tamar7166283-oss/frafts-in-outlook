
Set objOutlook = CreateObject("Outlook.Application")
Set objMail = objOutlook.CreateItem(0)

' הגדרת פרטי המייל
objMail.To = "t@outllok.com"
objMail.Subject = "gtg"
objMail.Body = "f"

' הוספת קובץ מצורף
objMail.Attachments.Add "C:\\תכנות\\תכנות ו\\outlook-draft-creator\\backend\\uploads\\1764189246567-×××××× ××××¨.docx"

' ✅ פתיחת החלון - Display מבטיח שהחלון נפתח!
objMail.Display

WScript.Echo "SUCCESS: Draft opened for t@outllok.com"
    