
# 🛡️ CyberDecode Pro

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-100%25-yellow.svg)](script.js)
[![Privacy](https://img.shields.io/badge/Privacy-Zero%20Telemetry-brightgreen.svg)](https://en.wikipedia.org/wiki/Client-side)
[![Client-Side](https://img.shields.io/badge/Client--Side-100%25-important.svg)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

**CyberDecode Pro** is a next‑generation, **100% client‑side** Base64 & Hex security engine built for developers, security analysts, and power users. It encodes, decodes, and analyzes any text or file in real time—with **zero telemetry**, **full privacy**, and **no external dependencies**.

> 🔍 **Detect, decode, and analyze** — all data stays in your browser. No uploads, no tracking, just pure client‑side power.

---

## 🌟 Key Features

- 🔐 **Base64 & Hex Encoding / Decoding** – perfect for dev tools, CTF, and security workflows.
- 🧠 **Real‑Time Format Detection** – auto‑detects Base64, Hex, URL‑encoded, or plain text.
- 📊 **Shannon Entropy Calculator** – assess randomness with a single glance.
- 🖼️ **MIME & File Type Detection** – identifies PNG, JPEG, PDF, ZIP, JSON, and more.
- 🌍 **Multi‑Language Interface** – English, العربية (Arabic), and Français (French).
- 📁 **File Drop Support** – drag & drop any file up to **50 MB**.
- 🧹 **Hex Dump Viewer** – visualize binary data in classic hex‑dump format.
- 📦 **Multi‑Format Export** – download results as **TXT**, **JSON**, or **HEX**.
- 🕒 **Session History** – keeps your last 50 actions locally.
- 🎨 **Dark / Light Theme** – automatic system‑preference detection + manual toggle.
- 🧘 **Privacy First** – **zero telemetry**, **zero external calls**, **zero cookies**.

---

## 🚀 Tech Stack & Architecture

CyberDecode Pro is built entirely with vanilla HTML, CSS, and JavaScript. It uses no backend, no external APIs, and no third‑party analytics.

| Component       | Technology                                |
|-----------------|-------------------------------------------|
| **UI Framework**| Vanilla HTML5 + Tailwind CSS (CDN)        |
| **Icons**       | Lucide (CDN)                              |
| **Fonts**       | Inter + JetBrains Mono (Google Fonts)     |
| **State**       | In‑memory (session only)                  |
| **Storage**     | localStorage (theme & language preferences) |
| **Encoding**    | Web APIs: `TextEncoder`, `TextDecoder`, `btoa`, `atob` |
| **Security**    | 100% client‑side, no data leaves the browser |

---

## 📦 Installation & Usage

### 🔧 Quick Start

1. **Clone the repository**  
   ```bash
   git clone https://github.com/Hadjer-ksm/cyberdecode-pro.git
   cd cyberdecode-pro
Open in your browser
Just open index.html directly — no server required.

bash
open index.html
# or double‑click the file in your file explorer
Start using it

Paste text or Base64/Hex data into the Input area.

Click Encode or Decode – the engine auto‑detects the format.

Switch between Raw, Hex Dump, and Cleaned views.

Drag & drop a file to encode it instantly.

⌨️ Keyboard Shortcuts
Shortcut	Action
Ctrl + Enter	Swap Input ↔ Output
Esc (in Input)	Clear Input field
Ctrl + Shift + C	Copy Output to clipboard
Esc (anywhere)	Close modals / dropdowns
🔒 Privacy & Security Standards
✅ 100% Client‑Side – no data ever touches a server.

✅ Zero Telemetry – no analytics, no tracking pixels, no logs.

✅ No Cookies – we store only your theme and language preferences in localStorage.

✅ Local Processing – all encoding/decoding happens inside your browser using native Web APIs.

✅ Transparent Code – the entire source is open for inspection.

🔐 Your data is your data. CyberDecode Pro never sees it, stores it, or transmits it.

📄 License & Contributing
This project is licensed under the MIT License. You are free to use, modify, and distribute it, provided you retain the original copyright notice.

Contributions are welcome!
Feel free to open issues, suggest features, or submit pull requests. Please follow the existing code style and include clear commit messages.

🌐 Bilingual Section / القسم ثنائي اللغة
🛡️ سايبر ديكود برو
https://img.shields.io/badge/License-MIT-blue.svg
https://img.shields.io/badge/JavaScript-100%2525-yellow.svg
https://img.shields.io/badge/Privacy-Zero%2520Telemetry-brightgreen.svg
https://img.shields.io/badge/Client--Side-100%2525-important.svg

سايبر ديكود برو هو محرك أمان من الجيل التالي لتشفير وفك تشفير Base64 و Hex، يعمل بالكامل على جانب العميل. صُمم للمطورين ومحللي الأمن والمستخدمين المحترفين. يقوم بتشفير وفك تشفير وتحليل أي نص أو ملف في الوقت الفعلي، مع صفر اتصالات خارجية، خصوصية كاملة، وبدون أي اعتماد على خوادم خارجية.

🔍 اكتشف، فكّك، وحلّل — كل بياناتك تبقى في متصفحك. لا رفع، لا تتبع، فقط قوة المعالجة المحلية.

🌟 الميزات الرئيسية
🔐 تشفير وفك تشفير Base64 و Hex – مثالي لأدوات المطورين ومسابقات الأمن السيبراني.

🧠 كشف التنسيق في الوقت الفعلي – يكتشف تلقائياً Base64، Hex، ترميز URL، أو النص العادي.

📊 حاسبة إنتروبيا شانون – تقييم العشوائية بنظرة واحدة.

🖼️ كشف نوع الملف MIME – يتعرف على PNG، JPEG، PDF، ZIP، JSON، وغيرها.

🌍 واجهة متعددة اللغات – الإنجليزية، العربية، والفرنسية.

📁 دعم سحب الملفات – اسحب أي ملف بحجم يصل إلى 50 ميجابايت.

🧹 عارض Hex Dump – عرض البيانات الثنائية بتنسيق كلاسيكي.

📦 تصدير متعدد الصيغ – تحميل النتائج كـ TXT، JSON، أو HEX.

🕒 سجل الجلسة – يحفظ آخر 50 إجراء محلياً.

🎨 سمة داكنة / فاتحة – تكتشف تفضيل النظام وتسمح بالتبديل اليدوي.

🧘 الخصوصية أولاً – صفر اتصالات خارجية، صفر تتبع، صفر ملفات تعريف ارتباط.

🚀 هيكل التقنية والمعمارية
صُمم سايبر ديكود برو بالكامل باستخدام HTML و CSS و JavaScript النقية. لا يستخدم أي خادم خلفي، ولا واجهات برمجة تطبيقات خارجية، ولا أدوات تحليل إحصائي.

المكون	التقنية
إطار الواجهة	HTML5 + Tailwind CSS (CDN)
الأيقونات	Lucide (CDN)
الخطوط	Inter + JetBrains Mono (Google Fonts)
الحالة	ذاكرة مؤقتة (الجلسة فقط)
التخزين	localStorage (لإعدادات السمة واللغة)
التشفير	واجهات برمجة الويب: TextEncoder، TextDecoder، btoa، atob
الأمان	معالجة محلية 100%، لا تغادر البيانات المتصفح
📦 التثبيت والاستخدام
🔧 بداية سريعة
انسخ المستودع

bash
git clone https://github.com/Hadjer-ksm/cyberdecode-pro.git
cd cyberdecode-pro
افتحه في المتصفح
فقط افتح index.html مباشرة — لا حاجة لخادم.

bash
open index.html
# أو انقر مرتين على الملف في مستكشف الملفات
ابدأ الاستخدام

الصق النص أو بيانات Base64/Hex في منطقة الإدخال.

انقر تشفير أو فك التشفير – يقوم المحرك باكتشاف التنسيق تلقائياً.

بدّل بين عروض البيانات الخام، Hex Dump، والمنقّى.

اسحب ملفاً وأفلته لتشفيره فوراً.

⌨️ اختصارات لوحة المفاتيح
الاختصار	الإجراء
Ctrl + Enter	تبديل الإدخال ↔ الإخراج
Esc (في الإدخال)	مسح حقل الإدخال
Ctrl + Shift + C	نسخ الإخراج إلى الحافظة
Esc (في أي مكان)	إغلاق النوافذ المنبثقة / القوائم
🔒 معايير الخصوصية والأمان
✅ معالجة محلية 100% – لا تصل أي بيانات إلى أي خادم.

✅ صفر اتصالات خارجية – لا تحليلات، لا بيكسلات تتبع، لا سجلات.

✅ بدون ملفات تعريف ارتباط – نخزن فقط تفضيلات السمة واللغة في localStorage.

✅ معالجة محلية – كل عمليات التشفير وفك التشفير تتم داخل المتصفح باستخدام واجهات برمجة الويب الأصلية.

✅ كود مفتوح وشفاف – المصدر بالكامل متاح للاطلاع.

🔐 بياناتك ملكك. سايبر ديكود برو لا يراها، ولا يخزنها، ولا ينقلها.

📄 الرخصة والمساهمة
هذا المشروع مرخص بموجب رخصة MIT. يمكنك استخدامه وتعديله وتوزيعه بحرية، مع الاحتفاظ بإشعار حقوق النشر الأصلي.

المساهمات مرحب بها!
لا تتردد في فتح طلبات (issues)، أو اقتراح ميزات، أو تقديم طلبات دمج (pull requests). يُرجى اتباع أسلوب الكود الحالي وتضمين رسائل التزام واضحة.

Made with 🔐 by Hadjer-ksm