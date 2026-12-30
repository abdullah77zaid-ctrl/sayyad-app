/* إعدادات «سؤال للصيادين» — املأ القيم دي من مشروع Firebase بتاعك.
 *
 * لو سبتها فاضية (زي ما هي)، التطبيق بيشتغل في وضع تجريبي: الشكل شغال،
 * السؤال والردود بيتحفظوا على الموبايل بس، ومفيش إشعارات بتوصل لحد تاني.
 *
 * خطوات الحصول على القيم: شوف ملف SETUP-ar.md.
 */
window.SY_CONFIG = {
  survey: false,             // «سؤال ليك» مقفول دلوقتي. خليها true بعد ما تحط إعدادات Firebase تحت.
  firebase: {
    apiKey: '',              // من Project settings ← Your apps ← SDK setup
    authDomain: '',          // <project>.firebaseapp.com
    projectId: '',           // <project>
    storageBucket: '',       // <project>.appspot.com
    messagingSenderId: '',
    appId: '',
    vapidKey: ''             // Project settings ← Cloud Messaging ← Web Push certificates
  },
  adminEmail: '',            // إيميلك على جوجل — هو الوحيد اللي يقدر يبعت سؤال
  workerUrl: ''              // رابط الـCloudflare Worker اللي بيبعت الإشعارات (اختياري في الأول)
};
