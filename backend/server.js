// ■ Local Outlook Draft Service – Complete Ready Version

const express = require('express');
const multer  = require('multer');
const cors    = require('cors');
const path    = require('path');
const fs      = require('fs');
const { exec } = require('child_process');

//─────────────────────────────────────────────────────────────
// הגדרות בסיס
//─────────────────────────────────────────────────────────────

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// אחסון קבצים זמניים
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname,'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    cb(null,dir);
  },
  filename: (req,file,cb)=>{
    cb(null, Date.now()+"-"+file.originalname);
  }
});

const upload = multer({storage, limits:{fileSize:10*1024*1024}});

// בדיקת שירות
app.get('/health',(req,res)=> res.json({status:'ok',platform:process.platform}));

//─────────────────────────────────────────────────────────────
// יצירת טיוטות Outlook
//─────────────────────────────────────────────────────────────

app.post('/create-drafts',upload.single('file'),async(req,res)=>{
  try{
    const { subject, recipients, body } = req.body;
    const file = req.file;

    if(!subject || !recipients || !body || !file){
      return res.status(400).json({error:"שדות חובה חסרים"});
    }

    const list = recipients.split(',').map(x=>x.trim()).filter(Boolean);

    if(list.length===0) return res.status(400).json({error:"לא נמצאו נמענים"});

    const out=[];

    for(const to of list){
      try{
        await createDraftPS({to,subject,body,attachment:file.path});
        out.push({recipient:to,status:"opened"});
      }catch(e){
        out.push({recipient:to,status:"failed",reason:e.message});
      }
    }

    res.json({sent:list.length,results:out});

  }catch(err){
    res.status(500).json({error:"כשל מערכת",details:err.message});
  }
});

//─────────────────────────────────────────────────────────────
// PowerShell draft creator — כל טיוטה גם נשמרת וגם נפתחת!
//─────────────────────────────────────────────────────────────

function createDraftPS({to,subject,body,attachment}){
  return new Promise((resolve,reject)=>{

    const psScript = `
$outlook = New-Object -ComObject Outlook.Application

$mail = $outlook.CreateItem(0)
$mail.To      = "${to}"
$mail.Subject = "${subject}"
$mail.Body    = "${body.replace(/"/g,'""').replace(/\r?\n/g,"`r`n")}"

if(Test-Path "${attachment}"){ $mail.Attachments.Add("${attachment}") }

$mail.Save()
$mail.Display()            # ← זה מה שפותח כל טיוטה בנפרד

Write-Output "DONE"
`;

    const temp = path.join(__dirname,'_draft.ps1');
    fs.writeFileSync(temp,'\ufeff'+psScript,'utf8');

    exec(`powershell -ExecutionPolicy Bypass -File "${temp}"`,
      (err,stdout,stderr)=>{
        fs.unlinkSync(temp);

        if(err)   return reject(err);
        if(stderr)return reject(new Error(stderr));
        resolve(stdout);
      });
  });
}

//─────────────────────────────────────────────────────────────
// הפעלה
//─────────────────────────────────────────────────────────────

app.listen(PORT,()=>console.log(`READY → http://localhost:${PORT}/create-drafts`));
