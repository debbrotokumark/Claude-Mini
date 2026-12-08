(function () {
  var STORAGE_KEY = 'claude_mini_lang';

  var TITLES = {
    home: {
      en: 'Claude Mini — Floating Claude for Windows',
      bn: 'Claude Mini — Windows-এর জন্য ফ্লোটিং Claude'
    },
    docs: {
      en: 'Documentation — Claude Mini',
      bn: 'ডকুমেন্টেশন — Claude Mini'
    }
  };

  var BN = {
    // Navbar & shared
    'nav.features': 'ফিচার',
    'nav.screenshots': 'স্ক্রিনশট',
    'nav.shortcuts': 'শর্টকাট',
    'nav.docs': 'ডকুমেন্টেশন',
    'nav.faq': 'প্রশ্নোত্তর',
    'nav.home': 'হোম',
    'nav.download': 'ডাউনলোড',
    'btn.download_win': 'Windows-এর জন্য ডাউনলোড',

    // Hero (index.html)
    'hero.eyebrow': 'Windows 10 / 11 &middot; ফ্রি &middot; v1.0.0',
    'hero.title': 'Claude, <span>সবসময়</span><br>আপনার হাতের নাগালে।',
    'hero.lead': 'Claude Mini আপনার স্ক্রিনের উপরে ভাসমান একটি ছোট উইন্ডোতে <b>আসল Claude ওয়েবসাইট</b> — <b>claude.ai/new</b> — খুলে দেয়। কোনো API বা আলাদা লগইন ছাড়াই, নিজের claude.ai অ্যাকাউন্টে সাইন-ইন করে এক শর্টকাটেই Claude ব্যবহার করুন।',
    'hero.docs': 'ডকুমেন্টেশন দেখুন',
    'hero.b1': '<i></i>ফ্রি ডাউনলোড',
    'hero.b2': '~৭১ MB পোর্টেবল',
    'hero.b3': 'API key লাগবে না',
    'hero.b4': 'Electron 33.4.11',
    'hero.note': 'আপনার নিজের Claude Free, Pro বা Max অ্যাকাউন্টেই কাজ করে। <a href="#faq">সাইন-ইন করা কি নিরাপদ?</a>',
    'hero.float': 'এক ক্লিকেই দেখান বা লুকান',

    // Features
    'feat.eyebrow': 'কেন Claude Mini?',
    'feat.title': 'Claude-এর সব সুবিধা।<br>বাড়তি কোনো ঝামেলা নেই।',
    'feat.sub': 'নতুন কোনো চ্যাটবট নয়, API-এর বাড়তি খরচও নেই। আপনার পরিচিত Claude-কেই কাজের পাশে দ্রুত ও সহজে ব্যবহার করার জন্য একটি হালকা উইন্ডো।',
    'feat.c1.t': 'আসল claude.ai/new',
    'feat.c1.p': 'সরাসরি আসল Claude ওয়েবসাইটের নতুন চ্যাটে খুলে যায়। আপনার আগের চ্যাট, প্রোজেক্ট ও মডেল বাছাই ব্রাউজারের মতোই কাজ করে।',
    'feat.c2.t': 'ভাসমান, সবসময় উপরে',
    'feat.c2.p': 'ডিফল্ট সাইজ ৪২০ &times; ৬৫০ পিক্সেল, যা ৩৬০ &times; ৫২০ থেকে ৯০০ &times; ১০০০ পর্যন্ত ছোট-বড় করা যায়। Word, VS Code বা ব্রাউজারের উপরেই পিন করে রাখুন।',
    'feat.c3.t': 'কম্প্যাক্ট মোড',
    'feat.c3.p': 'ছোট ও পরিচ্ছন্ন ভিউয়ের জন্য সাইডবার ও হিস্ট্রি লুকিয়ে রাখে। টাইটেলবার, ট্রে বা Settings থেকে অন/অফ করা যায়। সাইটের ডিজাইন বদলালেও সাধারণ মোডে স্বাভাবিকভাবেই চলবে।',
    'feat.c4.t': 'গ্লোবাল শর্টকাট',
    'feat.c4.p': '<b>Ctrl+Shift+Space</b> দিয়ে দেখান বা লুকান, <b>Ctrl+Shift+C</b> দিয়ে লেখা কপি করুন, <b>Esc</b> দিয়ে মিনিমাইজ করুন। শর্টকাট নিজের মতো বদলানোও যায়।',
    'feat.c5.t': 'সিস্টেম ট্রে-তে থাকে',
    'feat.c5.p': 'উইন্ডো বন্ধ করলে অ্যাপ বন্ধ না হয়ে সিস্টেম ট্রে-তে চলে যায়। ট্রে মেনুতে পাবেন: Show/Hide, Always on Top, Compact Mode, Open Full Claude Website, Settings ও Exit।',
    'feat.c6.t': 'Claude-এর মতোই ভয়েস',
    'feat.c6.p': 'Claude-এর নিজস্ব মাইক্রোফোন ও ভয়েস-মোড ব্যবহার করে। মাইক্রোফোন শুধু claude.ai-এর জন্যই চালু থাকে, ক্যামেরা কখনোই ব্যবহার হয় না এবং অ্যাপ কোনো অডিও রেকর্ড করে না।',
    'feat.c7.t': 'নিরাপদ ও প্রাইভেট',
    'feat.c7.p': 'Context isolation চালু, Node integration বন্ধ, স্যান্ডবক্স ও ওয়েব সিকিউরিটি সক্রিয়। কোনো পাসওয়ার্ড বা টোকেন সেভ করা হয় না। বাইরের লিংক আপনার সিস্টেম ব্রাউজারে খোলে।',
    'feat.c8.t': 'আগের জায়গা মনে রাখে',
    'feat.c8.p': 'উইন্ডোর অবস্থান ও সাইজ সেভ থাকে এবং একাধিক মনিটর বা ডিসপ্লে স্কেলিং বদলালেও ঠিক জায়গায় খুলে যায়।',
    'feat.c9.t': 'সহজ ও দরকারি সেটিংস',
    'feat.c9.p': 'Always on top, উইন্ডোজের সাথে স্টার্টআপ (ডিফল্টভাবে বন্ধ), স্টার্ট মিনিমাইজড, ৭০–১০০% স্বচ্ছতা (opacity), ডিফল্ট সাইজ, শর্টকাট এডিটর, থিম, রিসেট ও সেশন ক্লিয়ার সুবিধা।',

    // How it works
    'how.eyebrow': 'শুরু করুন',
    'how.title': 'তিন ধাপেই ব্যবহার শুরু করুন',
    'how.sub': 'নতুন অ্যাকাউন্ট খোলা, API key বসানো বা জটিল কোনো সেটআপের ঝামেলা নেই।',
    'how.s1.t': 'পোর্টেবল অ্যাপ ডাউনলোড করুন',
    'how.s1.p': 'ডাউনলোড ফোল্ডার থেকে <code>Claude Mini-1.0.0-portable-x64.exe</code> (~৭১ MB) ডাউনলোড করুন। আলাদা ইনস্টল করতে হবে না।',
    'how.s2.t': 'চালু করুন — SmartScreen অনুমতি দিন',
    'how.s2.p': 'অ্যাপটি unsigned হওয়ায় প্রথমবার Windows SmartScreen সতর্কতা দেখাতে পারে। &ldquo;More info&rdquo; &rarr; &ldquo;Run anyway&rdquo; ক্লিক করুন।',
    'how.s3.t': 'claude.ai-তে সাইন-ইন করুন',
    'how.s3.p': 'প্রথমবার অ্যাপের ভেতরেই ইমেইল, Google বা Apple দিয়ে সাইন-ইন করুন। সেশন সেভ থাকবে, তাই পরেরবার সরাসরি চ্যাট করতে পারবেন।',

    // Screenshots
    'shot.eyebrow': 'স্ক্রিনশট',
    'shot.title': 'স্ক্রিনে ছোট। কাজে বড়।',
    'shot.sub': 'Windows 11 ডেস্কটপের আসল স্ক্রিনশট — ছোট ফ্লোটিং উইন্ডো, পূর্ণ চ্যাট ভিউ এবং Settings।',
    'shot.c1.t': 'ডেস্কটপের উপরে ভাসমান',
    'shot.c1.p': 'ছোট উইন্ডোটি ডানপাশে উপরে সবসময় ভেসে থাকে — অন্য কাজ না থামিয়েই Claude-কে প্রশ্ন করুন।',
    'shot.c2.t': 'বড় করলে পূর্ণ Claude ভিউ',
    'shot.c2.p': 'এক ক্লিকেই পূর্ণ claude.ai/new ভিউতে বড় হয় — প্রম্পট বক্স, Chat / Cowork এবং মডেল সিলেক্টরসহ।',
    'shot.c3.t': 'সহজ ও গোছানো Settings',
    'shot.c3.p': 'Always on top, close-to-tray, compact mode, opacity, ডিফল্ট সাইজ, স্টার্টআপ ও থিম — সব এক উইন্ডোতে।',

    // Shortcuts
    'key.eyebrow': 'কিবোর্ড শর্টকাট',
    'key.title': 'সহজে মনে রাখার মতো শর্টকাট',
    'key.sub': 'মাত্র তিনটি শর্টকাটেই প্রায় সব কাজ হয়ে যায়। সবগুলোই Settings থেকে বদলানো যায়।',
    'key.th1': 'কাজ',
    'key.th2': 'শর্টকাট',
    'key.th3': 'বিস্তারিত',
    'key.r1.a': '<b>Claude Mini দেখান / লুকান</b>',
    'key.r1.n': 'Windows-এর যেকোনো জায়গা থেকে কাজ করে; পরিবর্তনযোগ্য।',
    'key.r2.a': '<b>সিলেক্ট করা লেখা কপি করুন</b>',
    'key.r2.n': 'সিলেক্ট করা অংশ কপি করে; Claude-এর নিজস্ব কপি বাটনও কাজ করে।',
    'key.r3.a': '<b>উইন্ডো মিনিমাইজ / লুকান</b>',
    'key.r3.n': 'অ্যাপের ভেতরে চাপলে কাজ করে; অ্যাপ ট্রে-তে চালু থাকে।',
    'key.r4.a': '<b>ছোট প্রম্পট বারে সংকুচিত করুন</b>',
    'key.r4.s': 'টাইটেলবারের Chevron বাটন',
    'key.r4.n': '৬৪ পিক্সেল বারে ছোট হয়ে যায়; আবার ক্লিক করলে বড় হয়।',
    'key.r5.a': '<b>কম্প্যাক্ট মোড অন/অফ</b>',
    'key.r5.s': 'সাইডবার বাটন / ট্রে / Settings',
    'key.r5.n': 'শুধু চ্যাট ও প্রম্পট দেখানোর জন্য সাইডবার লুকিয়ে রাখে।',
    'key.r6.a': '<b>সম্পূর্ণ বন্ধ করুন</b>',
    'key.r6.s': 'Tray &rarr; Exit',
    'key.r6.n': 'উইন্ডো কাটলে অ্যাপ ট্রে-তে লুকিয়ে থাকে, বন্ধ হয় না।',

    // Pricing
    'price.eyebrow': 'চিরদিন ফ্রি',
    'price.title': 'কোনো লাইসেন্স নেই। সাবস্ক্রিপশন নেই। বাড়তি শর্ত নেই।',
    'price.desc': 'Claude Mini সম্পূর্ণ ফ্রি — MIT লাইসেন্সের আওতায়, ডাউনলোড করতেও কোনো টাকা লাগে না। আপনার শুধু নিজের Claude অ্যাকাউন্ট থাকলেই চলবে, যা আপনি ব্রাউজারে ব্যবহার করেন।',
    'price.v1.p': 'ফ্রি ডাউনলোড &middot; কোনো লাইসেন্স key নেই &middot; কোনো মাসিক ফি নেই।',
    'price.v2.t': 'আপনার Claude অ্যাকাউন্ট',
    'price.v2.p': 'Free, Pro বা Max — শুধুমাত্র পেইড প্ল্যান নিলে Anthropic-কে পেমেন্ট করতে হয়।',
    'price.big': '৳০ <span>/ চিরদিন</span>',
    'price.li1': 'আসল claude.ai/new, সবসময় উপরে',
    'price.li2': 'কম্প্যাক্ট মোড, ট্রে, গ্লোবাল শর্টকাট',
    'price.li3': 'Claude-এর নিজস্ব কন্ট্রোলে ভয়েস সুবিধা',
    'price.li4': 'Settings, থিম, opacity, স্টার্টআপ অপশন',
    'price.li5': 'MIT লাইসেন্স — ফ্রি ব্যবহার ও শেয়ার করার সুবিধা',
    'price.btn': 'ফ্রি ডাউনলোড করুন',

    // FAQ (index.html)
    'faq.eyebrow': 'প্রশ্নোত্তর',
    'faq.title': 'সাধারণ জিজ্ঞাসা',
    'faq.q1': 'Claude Mini কি Anthropic-এর অফিশিয়াল অ্যাপ?',
    'faq.a1': 'না। Claude হলো Anthropic-এর পণ্য; Claude Mini একটি স্বতন্ত্র উইন্ডো র‍্যাপার, এটি Anthropic-এর সাথে যুক্ত বা অনুমোদিত নয়। এটি কেবল একটি ফ্লোটিং Electron উইন্ডোতে আসল claude.ai ওয়েবসাইট দেখায়।',
    'faq.q2': 'আমার কি API key বা নতুন অ্যাকাউন্ট লাগবে?',
    'faq.a2': 'না। কোনো API বা আলাদা লগইন নেই। ব্রাউজারের মতোই অ্যাপের ভেতরে ইমেইল, Google বা Apple দিয়ে claude.ai-তে সাইন-ইন করুন—সেশন সেভ থাকবে।',
    'faq.q3': 'অ্যাপের ভেতরে সাইন-ইন করা কি নিরাপদ?',
    'faq.a3': 'আপনার লগইন অ্যাপের নিজস্ব Chromium প্রোফাইলের কুকি ও সেশন স্টোরেজে থাকে। অ্যাপ কোনো পাসওয়ার্ড বা টোকেন সেভ করে না, স্যান্ডবক্স ও context isolation চালু রেখে চলে এবং শুধু claude.ai / anthropic.com ও Google / Apple লগইন পেজ ছাড়া বাকি সব লিংক সিস্টেম ব্রাউজারে খোলে।',
    'faq.q4': 'Windows SmartScreen সতর্কতা দেখালে কি ফাইলটি নিরাপদ?',
    'faq.a4': 'পোর্টেবল বিল্ডটি unsigned, তাই প্রথমবার চালু করলে SmartScreen সতর্কতা দেখায়—এটি স্বাভাবিক, ভাইরাস বা ম্যালওয়্যার নয়। &ldquo;More info&rdquo; &rarr; &ldquo;Run anyway&rdquo; নির্বাচন করুন।',
    'faq.q5': 'কম্প্যাক্ট মোড কী করে এবং কাজ না করলে কী হবে?',
    'faq.a5': 'কম্প্যাক্ট মোড Claude-এর সাইডবার লুকিয়ে রেখে শুধু চ্যাট ও প্রম্পট বক্স দেখায়। এটি Claude-এর পেজ স্ট্রাকচারের ওপর নির্ভরশীল, তাই সাইট বদলালে সাইডবার হাইড নাও হতে পারে। সেক্ষেত্রে কিছুই নষ্ট হবে না—অ্যাপ স্বাভাবিকভাবেই পূর্ণ ওয়েবসাইট মোডে চলতে থাকবে।',
    'faq.q6': 'এর কি ইনস্টলার আছে, নাকি শুধু পোর্টেবল exe?',
    'faq.a6': 'বর্তমানে রিলিজে শুধু পোর্টেবল exe দেওয়া হয়েছে—ইনস্টল ছাড়াই সরাসরি চালানো যায়। আপনি চাইলে সোর্স কোড থেকে Windows-এ <b>npm install</b> ও <b>npm run dist:win</b> চালিয়ে NSIS ইনস্টলার তৈরি করতে পারেন।',
    'faq.q7': 'এটি কি Mac বা Linux-এ কাজ করে?',
    'faq.a7': 'বর্তমান রিলিজ শুধু Windows 10/11 (x64)-এর জন্য। যেহেতু এটি Electron দিয়ে তৈরি, সোর্স থেকে Mac বা Linux-এর জন্য বিল্ড করা সম্ভব, তবে অফিশিয়াল রিলিজে তা দেওয়া বা টেস্ট করা হয়নি।',
    'faq.q8': 'Claude লোড না হলে বা ইন্টারনেট না থাকলে কী হবে?',
    'faq.a8': 'সাদা ফাঁকা স্ক্রিনের বদলে Retry বাটনসহ একটি সুন্দর error মেসেজ দেখাবে। ইন্টারনেট সংযোগ ঠিক করে Retry চাপুন।',

    // Download CTA
    'dl.title': 'Windows-এর জন্য Claude Mini ডাউনলোড করুন',
    'dl.sub': 'ফ্রি ডাউনলোড &middot; v1.0.0 &middot; পোর্টেবল exe, ~৭১ MB &middot; Windows 10/11 (x64)। ইনস্টল, লাইসেন্স key বা API key লাগবে না।',
    'dl.btn': 'Google Drive থেকে ডাউনলোড',
    'dl.meta': 'ফাইল: Claude Mini-1.0.0-portable-x64.exe &middot; Unsigned — SmartScreen: More info &rarr; Run anyway &middot; GitHub-এ সোর্স (MIT)',

    // Contact
    'con.eyebrow': 'যোগাযোগ',
    'con.title': 'কোনো প্রশ্ন, মতামত বা বাগ জানাতে চান?',
    'con.sub': 'Claude Mini তৈরি ও পরিচালনা করেছেন দেবব্রত কুমার কর্মকার। যেকোনো সময় যোগাযোগ করতে পারেন।',
    'con.dev.t': 'ডেভেলপার',
    'con.dev.p': 'দেবব্রত কুমার কর্মকার',
    'con.email.t': 'ইমেইল',
    'con.phone.t': 'ফোন / WhatsApp',
    'con.wa': 'WhatsApp-এ চ্যাট করুন',

    // Footer
    'foot.desc': 'আসল Claude ওয়েবসাইটের জন্য একটি হালকা, ভাসমান ও সবসময় উপরে থাকা উইন্ডো। ফ্রি, MIT লাইসেন্সপ্রাপ্ত, Windows-এর জন্য তৈরি।',
    'foot.prod': 'প্রোডাক্ট',
    'foot.con': 'যোগাযোগ',
    'foot.copy': '&copy; ২০২৬ দেবব্রত কুমার কর্মকার &middot; Claude Mini v1.0.0 &middot; MIT লাইসেন্স',
    'foot.disc': 'Claude হলো Anthropic-এর পণ্য। Claude Mini একটি স্বতন্ত্র উইন্ডো র‍্যাপার, এটি Anthropic-এর সাথে যুক্ত বা অনুমোদিত নয়।',

    // Docs page (docs.html)
    'doc.side.t': 'ডকুমেন্টেশন',
    'doc.side.1': '১. পরিচিতি',
    'doc.side.2': '২. ডাউনলোড ও ইনস্টল',
    'doc.side.3': '৩. শর্টকাট',
    'doc.side.4': '৪. সেটিংস',
    'doc.side.5': '৫. কম্প্যাক্ট মোড',
    'doc.side.6': '৬. সিস্টেম ট্রে',
    'doc.side.7': '৭. নিরাপত্তা ও প্রাইভেসি',
    'doc.side.8': '৮. সমস্যা সমাধান',
    'doc.side.9': '৯. সোর্স থেকে বিল্ড',
    'doc.side.10': '১০. প্রশ্নোত্তর',

    'doc.h1': 'Claude Mini — ব্যবহারের নির্দেশিকা',
    'doc.lead': 'Claude Mini v1.0.0 হলো <b>আসল Claude ওয়েবসাইটের</b> জন্য একটি হালকা, ভাসমান ও সবসময় উপরে থাকা ডেস্কটপ অ্যাপ। এটি Electron 33.4.11 দিয়ে তৈরি, MIT লাইসেন্সপ্রাপ্ত এবং Windows 10/11 (x64)-এ চলে। এই গাইডে ইনস্টল, শর্টকাট, সেটিংস, কম্প্যাক্ট মোড, ট্রে, নিরাপত্তা, সমস্যা সমাধান ও সোর্স থেকে বিল্ড করার সব নিয়ম দেওয়া আছে।',
    'doc.intro.call': '<b>এটি কী — এবং কী নয়।</b> এটি একটি ছোট উইন্ডো যা সরাসরি আসল Claude ওয়েবসাইট <b>claude.ai/new</b> দেখায়। এটি কোনো আলাদা চ্যাটবট, Anthropic API ক্লায়েন্ট বা আলাদা লগইন সিস্টেম নয়। ব্রাউজারের মতোই আপনি নিজের claude.ai অ্যাকাউন্টে সাইন-ইন করবেন এবং আপনার সেশন সেভ থাকবে।',

    'doc.s2.h2': '২. ডাউনলোড ও ইনস্টল',
    'doc.s2.req': '<b>প্রয়োজনীয়তা:</b> Windows 10 বা Windows 11 (x64), ইন্টারনেট সংযোগ এবং একটি Claude অ্যাকাউন্ট — Free, Pro বা Max।',
    'doc.s2.li1': '<a href="https://drive.google.com/drive/folders/1uAfL9MfZquc8XaQe8KqxWneo4FxhfcLq?usp=sharing" target="_blank" rel="noopener">Google Drive ডাউনলোড ফোল্ডার</a> থেকে <code>Claude Mini-1.0.0-portable-x64.exe</code> (~৭১ MB) ডাউনলোড করুন।',
    'doc.s2.li2': 'ফাইলটিতে ডাবল-ক্লিক করে চালু করুন। এটি পোর্টেবল অ্যাপ, তাই আলাদা ইনস্টল করতে হবে না।',
    'doc.s2.li3': 'Windows SmartScreen সতর্কতা দেখালে <b>More info</b> &rarr; <b>Run anyway</b> ক্লিক করুন। অ্যাপটি unsigned হওয়ায় প্রথমবার এই সতর্কতা দেখাতে পারে।',
    'doc.s2.li4': 'প্রথমবার অ্যাপের ভেতরেই ইমেইল, Google বা Apple দিয়ে claude.ai-তে সাইন-ইন করুন। সেশন অ্যাপের নিজস্ব প্রোফাইলে সেভ থাকবে, তাই পরেরবার সরাসরি লগইন অবস্থায় খুলবে।',
    'doc.s2.call': '<b>NSIS ইনস্টলার:</b> এই রিলিজে ইনস্টলার দেওয়া হয়নি, কারণ এটি তৈরি করতে Windows (অথবা Linux-এ Wine) লাগে। Windows কম্পিউটারে <code>npm install</code> ও তারপর <code>npm run dist:win</code> চালিয়ে ইনস্টলার তৈরি করতে পারেন — দেখুন <a href="#build">সোর্স থেকে বিল্ড</a>।',
    'doc.s2.cap': 'Windows 11-এ ছোট ভাসমান উইন্ডো হিসেবে পোর্টেবল অ্যাপটি চলছে।',

    'doc.s3.h2': '৩. শর্টকাট',
    'doc.s3.p1': 'মাত্র তিনটি শর্টকাটেই প্রায় সব কাজ হয়ে যায়। সবগুলোই Settings থেকে বদলানো যায় এবং কোনো শর্টকাটে conflict হলে অ্যাপ জানিয়ে দেয়।',
    'doc.s3.th2': 'ডিফল্ট শর্টকাট',
    'doc.s3.r3.s': '<kbd>Esc</kbd> (অ্যাপের ভেতরে)',
    'doc.s3.h3': 'টাইটেলবার কন্ট্রোল',
    'doc.s3.li1': '<b>Pin</b> — সবসময় উপরে (Always on top) রাখা অন/অফ করে।',
    'doc.s3.li2': '<b>Sidebar বাটন</b> — কম্প্যাক্ট মোড অন/অফ করে।',
    'doc.s3.li3': '<b>Chevron</b> — উইন্ডোটি ৬৪ পিক্সেলের ছোট প্রম্পট বারে সংকুচিত করে, আবার ক্লিক করলে বড় হয়।',
    'doc.s3.li4': '<b>Gear</b> — Settings খোলে।',
    'doc.s3.li5': '<b>Minimise / Close</b> — মিনিমাইজ উইন্ডো লুকায়; ক্লোজ করলে অ্যাপ সিস্টেম ট্রে-তে লুকিয়ে থাকে। সম্পূর্ণ বন্ধ করতে Tray &rarr; Exit ব্যবহার করুন।',
    'doc.s3.p2': '<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>-এর পাশাপাশি ওয়েবসাইটের ভেতরে থাকা Claude-এর নিজস্ব কপি বাটনগুলোও স্বাভাবিকভাবে কাজ করে।',

    'doc.s4.h2': '৪. সেটিংস',
    'doc.s4.p1': 'টাইটেলবারের Gear বাটন বা ট্রে মেনু থেকে Settings খুলুন। আপনার লগইন অ্যাপের নিজস্ব ব্রাউজার সেশনে থাকে — Settings-এ কোনো পাসওয়ার্ড সেভ থাকে না।',
    'doc.s4.th1': 'সেটিং',
    'doc.s4.th2': 'ডিফল্ট',
    'doc.s4.th3': 'কী কাজ করে',
    'doc.s4.r1.d': 'চালু',
    'doc.s4.r1.w': 'উইন্ডোটি অন্যান্য উইন্ডোর উপরে রাখে।',
    'doc.s4.r2.d': 'চালু',
    'doc.s4.r2.w': 'উইন্ডো বন্ধ করলে অ্যাপ বন্ধ না হয়ে ট্রে-তে লুকিয়ে থাকে।',
    'doc.s4.r3.d': 'চালু',
    'doc.s4.r3.w': 'সহজ চ্যাটের জন্য Claude-এর সাইডবার লুকিয়ে রাখে।',
    'doc.s4.r4.d': 'বন্ধ',
    'doc.s4.r4.w': 'শুধু প্রম্পট লেখার বক্স দেখায়।',
    'doc.s4.r5.d': '১০০%',
    'doc.s4.r5.w': '৭০% থেকে ১০০% পর্যন্ত স্বচ্ছতা পরিবর্তন করা যায়।',
    'doc.s4.r6.d': '৪২০ &times; ৬৫০ পিক্সেল',
    'doc.s4.r6.w': 'রিসেট করলে এই সাইজে ফিরে আসে; ৩৬০ &times; ৫২০ থেকে ৯০০ &times; ১০০০ পর্যন্ত রিসাইজযোগ্য।',
    'doc.s4.r7.d': 'বন্ধ',
    'doc.s4.r7.w': 'Windows চালু হওয়ার সাথে সাথে অ্যাপ চালু করে।',
    'doc.s4.r8.d': 'চালু',
    'doc.s4.r8.w': 'শুরুতে ট্রে-তে লুকানো অবস্থায় চালু হয়।',
    'doc.s4.r9.v': 'System, light বা dark।',
    'doc.s4.r10.d': 'উপরে দেখুন',
    'doc.s4.r10.w': 'show/hide এবং copy শর্টকাট এডিট করা যায়; conflict হলে জানিয়ে দেয়।',
    'doc.s4.h3': 'রিসেট ও ডেটা ক্লিয়ার',
    'doc.s4.li1': '<b>Restore defaults</b> — সব সেটিংস ডিফল্ট অবস্থায় ফিরিয়ে আনে।',
    'doc.s4.li2': '<b>Clear session / cache</b> — সতর্কতা দেখিয়ে অ্যাপের সেশনের সব কুকি, লোকাল স্টোরেজ ও ক্যাশ মুছে দেয়। সম্পূর্ণ সাইন-আউট বা লগইন সমস্যা ঠিক করতে এটি ব্যবহার করুন।',
    'doc.s4.cap': 'Settings: উইন্ডো, স্টার্টআপ ও অ্যাপিয়ারেন্সের সব অপশন এক জায়গায়।',

    'doc.s5.h2': '৫. কম্প্যাক্ট মোড',
    'doc.s5.p1': 'কম্প্যাক্ট মোড Claude-এর সাইডবার ও হিস্ট্রি লুকিয়ে রাখে যাতে ছোট উইন্ডোতে শুধু চ্যাট ও প্রম্পট বক্স ভালোভাবে দেখা যায়। টাইটেলবার, ট্রে মেনু বা Settings থেকে এটি পরিবর্তন করা যায়।',
    'doc.s5.call': '<b>ডিজাইনগত সীমাবদ্ধতা:</b> কম্প্যাক্ট মোড Claude-এর পেজ স্ট্রাকচারের ওপর ভিত্তি করে সাইডবার লুকায়। Anthropic সাইটের ডিজাইন পরিবর্তন করলে সাইডবার হাইড নাও হতে পারে। সেক্ষেত্রে কিছুই নষ্ট হবে না—আপডেট না আসা পর্যন্ত পূর্ণ ওয়েবসাইট মোডে স্বাভাবিকভাবে ব্যবহার করতে পারবেন।',
    'doc.s5.p2': 'Settings-এর <b>Only input box</b> অপশনটি শুধু প্রম্পট বক্স দেখায় — উইন্ডো খুব ছোট রাখলে এটি দারুণ কাজে আসে।',

    'doc.s6.h2': '৬. সিস্টেম ট্রে',
    'doc.s6.p1': 'উইন্ডো লুকানো অবস্থায় অ্যাপটি ট্রে আইকনে থাকে। আইকনে ক্লিক বা রাইট-ক্লিক করলে পাবেন:',
    'doc.s6.li1': '<b>Show / Hide</b> — <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Space</kbd>-এর মতোই কাজ করে।',
    'doc.s6.li2': '<b>Always on Top</b> — পিন অন/অফ করে।',
    'doc.s6.li3': '<b>Compact Mode</b> — সাইডবার লুকানো অন/অফ করে।',
    'doc.s6.li4': '<b>Open Full Claude Website</b> — আপনার সিস্টেম ব্রাউজারে claude.ai খোলে।',
    'doc.s6.li5': '<b>Settings</b> — Settings উইন্ডো খোলে।',
    'doc.s6.li6': '<b>Exit</b> — অ্যাপটি সম্পূর্ণ বন্ধ করে। &ldquo;Close button hides to tray&rdquo; চালু থাকলে উইন্ডো কাটলে অ্যাপ বন্ধ হয় না।',

    'doc.s7.h2': '৭. নিরাপত্তা ও প্রাইভেসি',
    'doc.s7.li1': '<b>কোনো API, পাসওয়ার্ড বা টোকেন নয়।</b> লগইন তথ্য অ্যাপের নিজস্ব userData ফোল্ডারের Chromium সেশন স্টোরেজে (<code>persist:claude-mini</code>) সুরক্ষিত থাকে।',
    'doc.s7.li2': '<b>স্যান্ডবক্সড ওয়েবসাইট।</b> Context isolation চালু, Node integration বন্ধ, sandbox এবং web security চালু থাকে। ওয়েবসাইট আপনার কম্পিউটারের ফাইল বা শেল অ্যাক্সেস করতে পারে না।',
    'doc.s7.li3': '<b>নেভিগেশন অনুমোদন।</b> শুধুমাত্র claude.ai / anthropic.com এবং Google / Apple সাইন-ইন হোস্ট অ্যাপের ভেতরে খুলবে। বাকি সব লিংক আপনার ডিফল্ট ব্রাউজারে খুলবে।',
    'doc.s7.li4': '<b>ভয়েস প্রাইভেসি।</b> মাইক্রোফোন শুধু claude.ai-এর জন্য অনুমোদিত; ক্যামেরা কখনোই ব্যবহার হয় না। অ্যাপ কোনো অডিও রেকর্ড বা আপলোড করে না।',
    'doc.s7.li5': '<b>ত্রুটি প্রদর্শন।</b> অফলাইন থাকলে বা পেজ লোড না হলে সাদা স্ক্রিনের বদলে Retry বাটনসহ সুন্দর বার্তা দেখায়।',
    'doc.s7.call': '<b>দাবি পরিত্যাগ:</b> Claude হলো Anthropic-এর পণ্য। Claude Mini একটি স্বতন্ত্র উইন্ডো র‍্যাপার, এটি Anthropic-এর সাথে যুক্ত বা অনুমোদিত নয়।',

    'doc.s8.h2': '৮. সমস্যা সমাধান',
    'doc.s8.th1': 'সমস্যা',
    'doc.s8.th2': 'করণীয়',
    'doc.s8.r1.p': 'প্রথমবার চালুতে SmartScreen সতর্কতা দেয়',
    'doc.s8.r1.s': 'এটি স্বাভাবিক — পোর্টেবল বিল্ডটি unsigned। <b>More info</b> &rarr; <b>Run anyway</b> ক্লিক করুন।',
    'doc.s8.r2.p': 'Claude এরর বা ফাঁকা পেজ দেখায়',
    'doc.s8.r2.s': 'ইন্টারনেট সংযোগ পরীক্ষা করে <b>Retry</b> চাপুন। claude.ai সার্ভার ডাউন থাকলে কিছুক্ষণ পর আবার চেষ্টা করুন।',
    'doc.s8.r3.p': 'কম্প্যাক্ট মোডে সাইডবার লুকায় না',
    'doc.s8.r3.s': 'সম্ভবত Claude-এর পেজ লেআউট বদলেছে। আপাতত Full website মোড ব্যবহার করুন।',
    'doc.s8.r4.p': 'শর্টকাট কাজ করে না',
    'doc.s8.r4.s': 'অন্য কোনো অ্যাপ একই শর্টকাট ব্যবহার করছে। Settings-এ গিয়ে শর্টকাট এডিটরে অন্য একটি কম্বিনেশন সেট করুন।',
    'doc.s8.r5.p': 'লগইন আটকে গেছে বা মেয়াদ শেষ হয়েছে',
    'doc.s8.r5.s': 'Settings &rarr; <b>Clear session</b> ব্যবহার করে আবার claude.ai-তে সাইন-ইন করুন।',
    'doc.s8.r6.p': 'উইন্ডো স্ক্রিনের বাইরে খুলে যায়',
    'doc.s8.r6.s': 'কোনো মনিটর খোলা হলে অ্যাপ চালুর সময় স্বয়ংক্রিয়ভাবে উইন্ডোকে বর্তমান স্ক্রিনে ফিরিয়ে আনে।',
    'doc.s8.r7.p': 'অ্যাপ চালু হচ্ছে না',
    'doc.s8.r7.s': 'আপনি Windows 10/11 (x64) ব্যবহার করছেন কি না এবং অ্যান্টিভাইরাস ফাইলটি আটকেছে কি না দেখুন। ফাইল অসম্পূর্ণ হলে (~৭১ MB) <a href="https://drive.google.com/drive/folders/1uAfL9MfZquc8XaQe8KqxWneo4FxhfcLq?usp=sharing" target="_blank" rel="noopener">Drive ফোল্ডার</a> থেকে আবার ডাউনলোড করুন।',

    'doc.s9.h2': '৯. সোর্স থেকে বিল্ড',
    'doc.s9.p1': 'এর জন্য Node.js 20+ এবং npm লাগবে। সোর্স কোড MIT লাইসেন্সের অধীনে উন্মুক্ত।',
    'doc.s9.p2': '<b>Linux ক্রস-বিল্ড নোট:</b> Linux থেকে <code>npm run dist:win</code> চালালে পোর্টেবল exe তৈরি হয়, তবে NSIS ইনস্টলার তৈরি করতে Wine 8+ অথবা Windows মেশিন প্রয়োজন।',
    'doc.s9.p3': '<b>স্মোক টেস্ট:</b> রেফারেন্স বিল্ডে ১৭টি অটোমেটেড চেকের মধ্যে ১৬টি পাস করেছে।',

    'doc.s10.h2': '১০. প্রশ্নোত্তর',
    'doc.s10.q1': 'Claude Mini কি অফিশিয়াল অ্যাপ?',
    'doc.s10.a1': 'না — এটি একটি স্বতন্ত্র র‍্যাপার, Anthropic-এর সাথে যুক্ত বা অনুমোদিত নয়।',
    'doc.s10.q2': 'আমার কি API key লাগবে?',
    'doc.s10.a2': 'না। কোনো API নেই। অ্যাপের ভেতরে আপনার Free, Pro বা Max অ্যাকাউন্ট দিয়ে claude.ai-তে সাইন-ইন করুন।',
    'doc.s10.q3': 'এটি কি Mac বা Linux-এ চলে?',
    'doc.s10.a3': 'বর্তমান রিলিজ শুধু Windows 10/11 (x64)-এর জন্য। Electron সোর্স থেকে অন্য প্ল্যাটফর্মের জন্য বিল্ড করা সম্ভব, তবে তা অফিশিয়ালি সরবরাহ বা টেস্ট করা হয়নি।',
    'doc.s10.q4': 'ডেভেলপারের সাথে কীভাবে যোগাযোগ করবো?',
    'doc.s10.a4': 'দেবব্রত কুমার কর্মকার — <a href="mailto:info.debkk@gmail.com">info.debkk@gmail.com</a> অথবা <a href="tel:+8801745532992">+880 1745-532992</a> (<a href="https://wa.me/8801745532992" target="_blank" rel="noopener">WhatsApp</a>)।',
    'doc.s10.btn': 'Windows-এর জন্য Claude Mini ডাউনলোড'
  };

  function getSavedLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return v === 'bn' ? 'bn' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function applyLang(lang) {
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.dataset.en) {
        el.dataset.en = el.innerHTML;
      }
      var key = el.getAttribute('data-i18n');
      if (lang === 'bn' && Object.prototype.hasOwnProperty.call(BN, key)) {
        el.innerHTML = BN[key];
      } else {
        el.innerHTML = el.dataset.en;
      }
    }

    document.documentElement.lang = lang;

    var page = document.body.getAttribute('data-page');
    if (page && TITLES[page] && TITLES[page][lang]) {
      document.title = TITLES[page][lang];
    }

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var active = btn.getAttribute('data-set-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var openFaq = document.querySelectorAll('.faq-item.open .faq-a');
    for (var k = 0; k < openFaq.length; k++) {
      openFaq[k].style.maxHeight = openFaq[k].scrollHeight + 'px';
    }
  }

  function init() {
    var current = getSavedLang();
    applyLang(current);

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var next = this.getAttribute('data-set-lang');
        saveLang(next);
        applyLang(next);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
