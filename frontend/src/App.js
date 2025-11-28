import React, { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle, Upload, X, Plus } from 'lucide-react';

export default function OutlookDraftSender() {
  const [formData, setFormData] = useState({
    subject: '',
    recipients: '',
    body: '',
    file: null
  });
  const [recipientInputs, setRecipientInputs] = useState(['']);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [serviceStatus, setServiceStatus] = useState('checking');

  // בדיקת זמינות ה-Local Service
  React.useEffect(() => {
    checkServiceStatus();
  }, []);

  const checkServiceStatus = async () => {
    try {
      const response = await fetch('http://localhost:3000/health');
      if (response.ok) {
        setServiceStatus('connected');
      } else {
        setServiceStatus('error');
      }
    } catch (error) {
      setServiceStatus('disconnected');
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // בדיקת גודל קובץ (מקסימום 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setStatus({
          type: 'error',
          message: 'הקובץ גדול מדי. מקסימום: 10MB'
        });
        return;
      }
      setFormData({ ...formData, file });
      setStatus({ type: '', message: '' });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setStatus({ type: '', message: '' });

    // בניית רשימת נמענים ממספר אינפוטים
    const cleanedRecipients = recipientInputs
      .map((r) => r.trim())
      .filter((r) => r.length > 0);

    // ולידציה
    if (!formData.subject.trim()) {
      setStatus({ type: 'error', message: 'יש להזין נושא מייל' });
      setLoading(false);
      return;
    }

    if (cleanedRecipients.length === 0) {
      setStatus({ type: 'error', message: 'יש להזין לפחות נמען אחד' });
      setLoading(false);
      return;
    }

    if (!formData.body.trim()) {
      setStatus({ type: 'error', message: 'יש להזין תוכן המייל' });
      setLoading(false);
      return;
    }

    if (!formData.file) {
      setStatus({ type: 'error', message: 'יש לצרף קובץ קורות חיים' });
      setLoading(false);
      return;
    }

    try {
      // יצירת FormData לשליחת הקובץ
      const data = new FormData();
      data.append('subject', formData.subject);
      // שמירה על פורמט קודם: מחרוזת נמענים מופרדים בפסיקים
      data.append('recipients', cleanedRecipients.join(', '));
      data.append('body', formData.body);
      data.append('file', formData.file);

      // שליחה ל-Local Service
      const response = await fetch('http://localhost:3000/create-drafts', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();

      if (response.ok) {
        const recipientCount = cleanedRecipients.length;
        setStatus({
          type: 'success',
          message: `נוצרו ${recipientCount} טיוטות ב-Outlook בהצלחה! בדוק את תיבת הטיוטות שלך.`
        });
        
        // איפוס הטופס
        setFormData({
          subject: '',
          recipients: '',
          body: '',
          file: null
        });
        setRecipientInputs(['']);
        // איפוס input הקובץ
        const fileInput = document.querySelector('input[type="file"]');
        if (fileInput) fileInput.value = '';
      } else {
        setStatus({
          type: 'error',
          message: result.error || 'אירעה שגיאה ביצירת הטיוטות'
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'לא ניתן להתחבר ל-Local Service. ודא שהשירות פועל.'
      });
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFormData({ ...formData, file: null });
    const fileInput = document.querySelector('input[type="file"]');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6" dir="rtl">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Mail className="w-16 h-16 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            מערכת יצירת טיוטות Outlook
          </h1>
          <p className="text-gray-600">
            מלא את הפרטים ולחץ שלח ליצירת טיוטות מייל אוטומטיות
          </p>
        </div>

        {/* Service Status */}
        <div className="mb-6 p-4 rounded-lg bg-white shadow-sm">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-700">סטטוס שירות מקומי:</span>
            <div className="flex items-center gap-2">
              {serviceStatus === 'checking' && (
                <span className="text-yellow-600">בודק...</span>
              )}
              {serviceStatus === 'connected' && (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-600 font-semibold">מחובר</span>
                </>
              )}
              {serviceStatus === 'disconnected' && (
                <>
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <span className="text-red-600 font-semibold">לא מחובר</span>
                </>
              )}
            </div>
          </div>
          {serviceStatus === 'disconnected' && (
            <p className="text-sm text-red-600 mt-2">
              הפעל את ה-Local Service על localhost:3000
            </p>
          )}
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="space-y-6">
            {/* Subject */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                נושא המייל *
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="לדוגמה: מועמד מתאים לתפקיד פיתוח"
              />
            </div>

            {/* Recipients - שדות דינמיים */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                כתובות נמענים *
              </label>

              <div className="space-y-2">
                {recipientInputs.map((value, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <input
                      type="email"
                      value={value}
                      onChange={(e) => {
                        const newRecipients = [...recipientInputs];
                        newRecipients[index] = e.target.value;
                        setRecipientInputs(newRecipients);
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                      placeholder="example@company.com"
                    />
                    {recipientInputs.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          const newRecipients = recipientInputs.filter((_, i) => i !== index);
                          setRecipientInputs(newRecipients.length > 0 ? newRecipients : ['']);
                        }}
                        className="p-2 rounded-full border border-gray-300 hover:bg-red-50 hover:border-red-300 transition"
                        title="הסר נמען"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => setRecipientInputs([...recipientInputs, ''])}
                  className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 mt-1"
                >
                  <Plus className="w-4 h-4" />
                  <span>הוסף נמען נוסף</span>
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                תיווצר טיוטה נפרדת עבור כל נמען
              </p>
            </div>

            {/* Body */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                תוכן ההודעה *
              </label>
              <textarea
                value={formData.body}
                onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                rows={8}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                placeholder="שלום,&#10;&#10;מצורף קורות חיים של מועמד מתאים...&#10;&#10;בברכה,"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                קובץ קורות חיים *
              </label>
              {!formData.file ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition">
                  <Upload className="w-10 h-10 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">לחץ להעלאת קובץ</span>
                  <span className="text-xs text-gray-400 mt-1">PDF, DOC, DOCX (מקסימום 10MB)</span>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Upload className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="font-medium text-gray-800">{formData.file.name}</p>
                      <p className="text-xs text-gray-500">
                        {(formData.file.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1 hover:bg-indigo-100 rounded transition"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>
              )}
            </div>

            {/* Status Message */}
            {status.message && (
              <div
                className={`p-4 rounded-lg flex items-start gap-3 ${
                  status.type === 'error'
                    ? 'bg-red-50 border border-red-200'
                    : 'bg-green-50 border border-green-200'
                }`}
              >
                {status.type === 'error' ? (
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                )}
                <p
                  className={`text-sm ${
                    status.type === 'error' ? 'text-red-800' : 'text-green-800'
                  }`}
                >
                  {status.message}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={loading || serviceStatus !== 'connected'}
              className={`w-full py-4 rounded-lg font-semibold text-white transition flex items-center justify-center gap-2 ${
                loading || serviceStatus !== 'connected'
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>יוצר טיוטות...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>צור טיוטות ב-Outlook</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            הוראות שימוש
          </h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li>• ודא ש-Outlook מותקן ופועל במחשב</li>
            <li>• ודא שה-Local Service פועל על localhost:3000</li>
            <li>• מלא את כל השדות החובה (מסומנים ב-*)</li>
            <li>• לחץ "צור טיוטות" והמתן לאישור</li>
            <li>• בדוק את תיקיית הטיוטות ב-Outlook שלך</li>
          </ul>
        </div>
      </div>
    </div>
  );
}