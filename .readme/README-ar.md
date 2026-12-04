<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <img src="https://bun.sh/logo.svg" alt="Bun Runtime" border="0" width="128" />
  </p>

  <p>يشغل JavaScript و TypeScript باستخدام محرك Bun المستقل داخل عملية Android معزولة</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Bun-Runtime?color=534BAE&label=License"/></a>
  </p>
</div>

******

### اللغات

******

يدعم ملف README.md الحالي اللغات التالية:

- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-en.md)
- العربية [ar] # الحالي
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-es.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-fr.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-ru.md)
- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/.readme/README-zh-Hant-TW.md)

******

### مقدمة

******

Bun Runtime هو plugin مستقل يضيف إلى AutoJs6 محرك script حديثا اختياريا: [Bun](https://bun.sh/). بعد تثبيت plugin وتفعيله, يكفي وضع `"bun";` في السطر الأول من ملف JavaScript أو TypeScript ليتم تسليم هذا الملف إلى محرك Bun 1.4.0 حقيقي بدلا من محرك Rhino المدمج, فتصبح صياغة JavaScript الحديثة و TypeScript و Bun API المدمجة مثل `fetch` قابلة للاستخدام مباشرة على أجهزة Android.

يعمل plugin بطريقة بسيطة: يرسل AutoJs6 محتوى script إلى plugin, ويشغل plugin ملف Bun Android executable الرسمي في process معزولة خاصة به, ثم يعود الخرج مع النتيجة النهائية إلى console الخاصة بـ AutoJs6 في الوقت الفعلي. هذا Bun حقيقي, وليس alias أو طبقة محاكاة فوق Rhino أو Node.js. على Android 17 أو أحدث, اسمح بالأجهزة القريبة قبل تفعيل هذا الملحق في مركز ملحقات AutoJs6. يمكنك أيضا إدارة إذن الشبكة المحلية من صفحة إعدادات الملحق. دون الإذن يبقى الملحق معطلا ويتم تخطي التشغيل التلقائي بصمت. يخص الإذن هذا الملحق وهو مستقل عن إذن AutoJs6.

******

### التثبيت والاستخدام

******

1. جهز البيئة: ثبت AutoJs6 build 5278 (6.8.0) أو أحدث على Android 13 (API 33) أو أحدث.
2. ثبت plugin: نزل وثبت APK المطابق للجهاز من [Releases](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/releases). اختر `arm64-v8a` لمعظم الهواتف والأجهزة اللوحية, و `x86_64` للمحاكيات أو أجهزة x86_64, أو `universal` عند عدم التأكد (أكبر قليلا ويعمل على كليهما).
3. فعل plugin: افتح plugin center في AutoJs6 وفعل Bun Runtime. إذا ظهر plugin المثبت حديثا متوقفا, اضغط إجراء `تنشيط` الذي يعرضه المضيف.
4. شغل script: ضع `"bun";` وحده في السطر الأول من ملف JavaScript أو TypeScript (مع علامتي الاقتباس والفاصلة المنقوطة), ثم شغل الملف من AutoJs6 كالمعتاد.

> تحتاج ملفات المشروع إلى مضيف يتفاوض على أرشيف مساحة العمل. عندها يمكن لبرامج project.json/package.json استخدام الاستيراد النسبي; وإلا يرسل ملف مصدر واحد فقط. لا يتم تثبيت الاعتماديات تلقائيا (--no-install).

******

### بدء سريع

******

احفظ المحتوى التالي كملف script وشغله للتأكد من أن محرك Bun تولى التنفيذ:

```javascript
"bun";

console.log(`Bun ${Bun.version}`);
console.log(process.platform);
```

إذا سار كل شيء جيدا, يكون أول سطر في الخرج `Bun 1.4.0` والسطر الثاني `android`.

تعمل ملفات TypeScript مباشرة أيضا, دون compile مسبق أو إعداد إضافي:

```typescript
"bun";

type Greeting = { name: string };
const greeting: Greeting = { name: "AutoJs6" };
console.log(`Hello, ${greeting.name} from Bun ${Bun.version}`);
```

توجد في [samples/](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/tree/master/samples) أمثلة إضافية مشروحة وجاهزة للنسخ والتشغيل لطلبات الشبكة, وقراءة الملفات وكتابتها داخل مساحة العمل الخاصة, وstdout/stderr, وأنواع TypeScript. تلتزم كل الأمثلة بحدود المصدر الواحد الحالية و`--no-install`.

******

### الميزات

******

- محرك Bun حقيقي: يتم تنفيذ script مباشرة بواسطة Bun 1.4.0 Android executable الرسمي, دون transpilation ودون تمرير إلى محركات AutoJs6 الأخرى.
- TypeScript جاهز فورا: تعمل ملفات TS مباشرة دون خطوة compile أو إعداد إضافي, وتعمل صياغة JavaScript الحديثة و ESM syntax داخل الملف الواحد و Bun API المتاحة في Android build المثبتة.
- تنفيذ شفاف: يعود خرج مثل `console.log` إلى console الخاصة بـ AutoJs6 في الوقت الفعلي, وتبلغ النتيجة النهائية عن exit status والمدة وما إذا كان التشغيل انتهى بـ timeout أو تم إلغاؤه.
- مستقر وقابل للتحكم: يعمل كل script في plugin process معزولة, ويمكن إلغاؤه في أي وقت, ويتم إنهاؤه تلقائيا عند timeout, لذلك لا يسقط script معطوب AutoJs6 معه أبدا.
- مصدر محرك قابل للتحقق: يطابق Bun executable المضمن الإصدار الرسمي byte مقابل byte, ويتم فرض tag و commit والحجم و SHA-256 وخصائص ELF أثناء build و CI.
- تسليم محلي كامل: تغطي plugin metadata وتعليمات plugin center و README و changelog عشر لغات, وكلها مولدة من مجموعة مصادر واحدة تم التحقق منها.
- تحويلات OpenCC وواجهات الصور الشائعة عبر عميل المضيف, مع قراءة البكسلات والترميز والتحويل والبحث عن الألوان وتحرير الصور عند انتهاء التشغيل; يتطلب الوصول لملفات المضيف إذنا منفصلا معطلا افتراضيا.
- يدعم Bun التقاط الشاشة بإذن مستقل وموافقة Android والتنظيف عند الإلغاء أو انتهاء المهلة وإعادة الطلب.
- يحفظ Bun screenRecorder ملفات H.264 MP4 مع صوت AAC اختياري من الميكروفون أو التطبيقات أو مزيجهما ولقطات أثناء التسجيل, مع أذونات صوت مستقلة وتنظيف عند الإلغاء.
- واجهات Bun لإمكانية الوصول وعمليات التطبيقات والحافظة متوافقة مع Node.js مع أذونات مستقلة ودعم التطبيقات المحزمة.
- واجهات Bun للملفات والتخزين الدائم مع أذونات مستقلة وبيانات تخزين مشتركة مع Node.js.
- واجهات database/sqlite للمضيف في Bun وWorkers من Node.js مع استعلامات بمعاملات ومعاملات ذرية وتخزين دائم.
- أخذ عينات المستشعرات والاشتراك بها في Bun وWorkers من Node.js مع الإلغاء والتحرير التلقائي للمستمعين.
- Shell المضيف مع تدفق الإدخال والإخراج وتفويض Shizuku وتنظيف العمليات في Bun وNode.js وWorkers.

******

### القيود الحالية

******

- تحتاج ملفات المشروع إلى مضيف يتفاوض على أرشيف مساحة العمل. عندها يمكن لبرامج project.json/package.json استخدام الاستيراد النسبي; وإلا يرسل ملف مصدر واحد فقط. لا يتم تثبيت الاعتماديات تلقائيا (--no-install).
- لا تتم إضافة متغيرات Rhino العامة. استخدم SDK الصريح لواجهات المضيف الموثقة للنصوص والصور والتقاط الشاشة وUI/Compose وWebView والأتمتة. الواجهات غير المدرجة وكائنات Java العامة غير مدعومة.
- لا يوجد Java bridge: لا يستطيع Bun script الوصول مباشرة إلى Java class أو object في عملية AutoJs6.
- لا يوجد وعد بـ Bun toolchain كاملة: تقع `bunx` و executable المنتجة على الجهاز و runtime C compilation وأي native addon خارج النطاق المدعوم.
- ليس security sandbox: يعمل Bun script ككود موثوق في plugin process ويمكنه استخدام permission الممنوحة للـ plugin, لذلك شغل فقط script التي تثق بها.

******

### الأسئلة الشائعة

******

#### لماذا دوال AutoJs6 مثل `click()` و `toast()` غير متاحة في Bun script?

استورد `process.env.AUTOJS6_HOST_CLIENT_MODULE` وانتظر `createHostClient()`. يوفر المضيف build 5572 مع Bun Runtime 0.3.0 الواجهات `host.app` و`host.accessibility` و`host.clipboard`. فعّل الأذونات المستقلة في مركز الإضافات. تتطلب الإيماءات أيضا `accessibility.gesture`. تصرح المشاريع المحزمة بالأذونات نفسها. تبقى قواعد Android لخدمة إمكانية الوصول والوصول إلى الحافظة في المقدمة سارية. راجع [Host API](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/host-api.md). واجهات Bun للملفات والتخزين الدائم مع أذونات مستقلة وبيانات تخزين مشتركة مع Node.js. (`host.files`, `host.storage`, `host.storages`; `files.control`, `storage.control`.)

#### هل يمكنني استخدام حزم npm?

ليس بتثبيتها على الجهاز. يعمل plugin دائما بـ `--no-install` ولا ينزل dependency أبدا. إذا كانت مكتبة خارجية ضرورية فعلا, اجمع أولا script مع dependency الخاصة به من JS الخالص في ملف واحد على حاسوب, مثلا بـ `bun build`, ثم شغل هذا الملف على الجهاز; لا يمكن بهذه الطريقة استخدام الحزم التي تعتمد على native addon.

#### هل يمكن لـ script عمل `import` لملفات أخرى من المشروع?

تحتاج ملفات المشروع إلى مضيف يتفاوض على أرشيف مساحة العمل. عندها يمكن لبرامج project.json/package.json استخدام الاستيراد النسبي; وإلا يرسل ملف مصدر واحد فقط. لا يتم تثبيت الاعتماديات تلقائيا (--no-install).

#### لماذا Android 13 هو الحد الأدنى?

يستدعي Bun نداء النظام `close_range` في Linux (syscall 436), وهو غير مدرج في app seccomp allowlist على Android 12L وما قبله, لذلك يقتل process الخاصة بـ Bun بإشارة `SIGSYS` (تم إعادة إنتاجه على جهاز حقيقي API 31). يسمح Android 13 بهذا النداء, ونجحت اختبارات الأجهزة الحقيقية على API 33 و API 35. يتطلب دعم الإصدارات الأقدم عمل patch لـ Bun; انظر خريطة الطريق لمتابعة التقدم.

#### ماذا يحدث عندما ينتهي وقت script أو يطبع أكثر من اللازم?

يحدد كل تشغيل افتراضيا بـ 60 seconds; عند timeout يتم إنهاء process الخاصة بـ Bun وتوسم النتيجة بأنها انتهت المهلة. عندما يتجاوز خرج stdout و stderr مجتمعين 8 MiB, ينتهي التشغيل بخطأ تجاوز حد الخرج بدلا من الاقتطاع الصامت. في كلتا الحالتين, قسم المهمة أو قلل كمية الخرج.

#### هل أجهزة page-size بحجم 16 KB مدعومة?

16 KB: تجتاز ملفات ELF وAPK اختبارات المحاذاة. على Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), اجتاز APK التطوير v0.2.1 المخصص لـ arm64 مع Bun الرسمي اختبارات Binder الثمانية مرتين دون ترجمة المعمارية. تظل نتيجة ARM64 السابقة على AVD بمعمارية x86_64 نتيجة عبر الترجمة فقط; ويتوقف x86_64 الأصلي حتى مع سكربت بسيط برمز الخروج 134. هذا دليل تطوير خاص بالجهاز, وليس اعتمادا لـ APK إصدار منشور أو دعما عاما لـ 16 KB.

#### أي APK يجب أن أثبت?

تستخدم معظم الهواتف والأجهزة اللوحية `arm64-v8a`. استخدم baseline `x86_64` للمحاكيات أو أجهزة x86_64. عند عدم التأكد, ثبت `universal` الذي يتضمن كلا ABI; أكبر قليلا لكنه الخيار الأكثر أمانا.

#### أين أجد المساعدة في تشخيص مشكلات التثبيت والتشغيل?

راجع [دليل استكشاف الأخطاء (بالصينية)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/troubleshooting.md) للحصول على برنامج نصي بسيط وفحوص التنشيط وAndroid وABI وحجم الصفحة والمهلة وحدود المخرجات والاستيراد, والمعلومات المطلوبة للإبلاغ عن مشكلة.

******

### التوافق

******

- المحرك: Bun الرسمي 1.4.0, tag `bun-v1.4.0`, revision `1.4.0+34cbb9a40`, commit [`34cbb9a40b4bd1bd767d134a7065e66c2432a676`](https://github.com/oven-sh/bun/commit/34cbb9a40b4bd1bd767d134a7065e66c2432a676).
- النظام: Android 13 (API 33) أو أحدث, مع executable رسمية 64-bit لـ `arm64-v8a` و baseline `x86_64`. لا يدعم بعد Android 9 حتى 12L (API 28 حتى 32); تشرح الأسئلة الشائعة أعلاه السبب. نجحت اختبارات الأجهزة الحقيقية على API 33 و API 35.
- المضيف: AutoJs6 build 5278 أو أحدث, مع Bun runtime contract version 1.
- حدود كل تشغيل: مصدر حتى 16 MiB, وخرج stdout و stderr مجتمعين حتى 8 MiB, و timeout افتراضي مقداره 60 seconds.
- الحزم: تبقي single-ABI APK التثبيت أصغر, بينما تتضمن `universal` APK الأكبر كلا ABI المدعومين.
- أدلة الاختبار: تعرض [مصفوفة التوافق المولدة (بالصينية)](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/compatibility/MATRIX.md) الأجهزة ومستويات API ومعماريات ABI وأحجام الصفحات ونتائج كل مجموعة اختبارات مسجلة. تحتفظ الاختبارات الرسمية والتجريبية والمترجمة والفاشلة بنطاقها الخاص; ولا توسع هذه السجلات الدعم المعلن.

******

### الأذونات والتكامل

******

- يتولى مشرف منفصل مثبت للقراءة فقط المهلة والإلغاء وحدود الإخراج, حتى عندما يتجاهل البرنامج SIGTERM. ينتظر خروج عملية Bun المباشرة; وليس بيئة معزولة أو مديرا لكل العمليات التابعة المنفصلة.
- تتم حماية مكونات التنشيط (Wake) و info و runtime المصدرة بواسطة `org.autojs.permission.PLUGIN`, ويواصل AutoJs6 فحوص authorization المعتادة للـ plugin.
- توضع script snapshot في private directory خاصة بكل تشغيل, ويتم تشغيل Bun executable من read-only native library directory في Android بدلا من نسخها إلى writable storage.
- يسجل repository lock كلا من official release archive و binary المعبأة في APK; ترفض CI أي انحراف في الحجم أو SHA-256 أو خصائص ELF قبل build.
- يعلن plugin عن Internet permission لأن Bun script الموثوقة قد تستخدم network API مثل `fetch`. Plugin ليس sandbox; شغل فقط script التي تثق بها.

******

### أخطاء التشغيل واستكشاف الأخطاء

******

تستخدم الرسائل إعداد لغة Android للإضافة. قد تبقى تفاصيل التشخيص منخفضة المستوى ومخرجات Bun باللغة الإنجليزية.

- إذا لم يكن Bun Runtime مفعلا, افتح مركز الإضافات في AutoJs6 وامنح الإضافة الإذن ومكنها, واستخدم إجراء التنشيط إذا عرضه المضيف.
- تتطلب الإضافة الرسمية Android 13 (API 33) أو أحدث. لا يمكن تشغيلها على Android 9 إلى 12L; خفض المتطلب في ملف البيان لا يجعل بيئة التشغيل متوافقة.
- `TIMEOUT`: انتهت مهلة تشغيل Bun. اختصر المهمة أو عدل مهلة التشغيل ضمن الحد المسموح.
- `OUTPUT_LIMIT`: تجاوزت مخرجات Bun حد البايتات المحدد. قلل مخرجات stdout وstderr, ثم شغل السكربت مجددا.
- `RUNTIME_UNAVAILABLE`: Bun Runtime غير متاح. تحقق من توافق الجهاز وأعد تثبيت الإضافة إذا كانت ملفاتها غير مكتملة.

******

### واجهة plugin

******

هذا القسم موجه لمطوري مضيف AutoJs6 و plugin; يمكن للمستخدمين العاديين تخطيه. المعرفات والحدود الثابتة هي:

```text
application id: io.github.supermonster003.autojs6.plugin.bun.runtime
plugin id: bun-runtime
engine: bun
variant: bun-1.4.0-android
service action: org.autojs.plugin.bun.RUNTIME
service category: bun
aidl interface: org.autojs.plugin.bun.runtime.api.IBunRuntimePlugin
contract version: 1
aidl methods: getInfo(), getRuntimeInfo(), runScript(request, source, callback), cancelScript(executionId), prewarmRuntime()
minimum host build: 5278 (6.8.0)
source limit: 16 MiB
combined stdout/stderr streaming budget: 8 MiB
default timeout: 60 seconds
```

يتم اكتشاف `BunRuntimeService` عبر action `org.autojs.plugin.bun.RUNTIME` و category `bun`. يستقبل المصدر عبر `ParcelFileDescriptor` و execution ID ضمن الطلب, ثم ينفذ `bun run --no-install <source>` مع بقاء استدعاء `runScript` المتزامن نشطا. يتم إرسال stdout و stderr فقط كـ bounded chunk عبر oneway callback. يحتوي terminal Bundle المعاد و event باسم `finished` على status و diagnostic summary field فقط ولا يحمل complete output stream, مما يبقي كل Binder transaction دون size limit. تدعم service cancellation صريحة و runtime prewarming وتعمل في `:bun_runtime`.

16 KB: تجتاز ملفات ELF وAPK اختبارات المحاذاة. على Samsung SM-A566B (Android 16 / API 36, PAGE_SIZE=16384), اجتاز APK التطوير v0.2.1 المخصص لـ arm64 مع Bun الرسمي اختبارات Binder الثمانية مرتين دون ترجمة المعمارية. تظل نتيجة ARM64 السابقة على AVD بمعمارية x86_64 نتيجة عبر الترجمة فقط; ويتوقف x86_64 الأصلي حتى مع سكربت بسيط برمز الخروج 134. هذا دليل تطوير خاص بالجهاز, وليس اعتمادا لـ APK إصدار منشور أو دعما عاما لـ 16 KB.

******

### خريطة الطريق

******

تجيب خريطة الطريق عن سؤالين: ما الذي يعمل الآن وما الذي يأتي لاحقا. تصف العناصر المحددة السلوك الفعلي للإصدار الحالي; أما العناصر غير المحددة (المشاريع متعددة الملفات و AutoJs6 capability bridge ودعم إصدارات Android أوسع وترقيات Bun وغيرها) فهي خطط, وليست وعدا بدعم حالي.

- [عرض ROADMAP.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/ROADMAP.md)

******

### سجل الإصدارات

******

#### v0.23.0

_2026/12/05_

- `ميزة` يطابق host.camera وحدة camera في سكربتات AutoJs6 (يتطلب 3-Prism Camera 1.0.0 أو أحدث و AutoJs6 6.8.1 أو أحدث): سرد العدسات والتقاط الصور وفتح جلسة لتحليل الإطارات واحدا تلو الآخر والتحكم بالفلاش والتكبير والتعريض والتركيز, وتعاد النتائج على هيئة Promise; يعاد تدوير كل إطار تلقائيا عند انتهاء رد النداء, وعندما يتأخر النص البرمجي تحل الإطارات الجديدة محل القديمة وتعد ضمن الإطارات المسقطة; يكفي الإذن الجديد camera.control وحده, ولا يتطلب تحليل الإطارات والصور الملتقطة أي إذن للصور (يعاد تدوير الصور الملتقطة عبر host.camera.recycle); يوضح samples/camera-frames.bun.js تحليل الإطارات واحدا تلو الآخر والتقاط صورة
- `ميزة` عند إغلاق جلسة الكاميرا يذكر الحدث close السبب (script, host, pluginUi, cameraDisconnected, policy, error); وعندما يتولى المستخدم الكاميرا من واجهة 3-Prism Camera (pluginUi) ينتهي التنفيذ الحالي معها, كما في سكربتات AutoJs6
- `ميزة` يطابق host.video / host.audio وحدتي video / audio في سكربتات AutoJs6 (يتطلب AutoJs6 6.8.1 أو أحدث, وتتطلب المعالجة مثل القص والتحويل أيضا 3-Slate Studio): تسجيل الشاشة والصوت ومعلومات الوسائط والقص والدمج وتغيير السرعة وإعادة الترميز واستخراج الإطارات والتحويل إلى GIF والمزج والترجمات وسائر الطرق مع صيغها Async تعيد النتائج على هيئة Promise, ويستقبل onProgress في الخيارات التقدم ويعمل onStop بعد انتهاء التسجيل; يتطلب الإذن الجديد mediastudio.control, ويتطلب تسجيل الشاشة أيضا الإذنين screen.capture و screen.record, ويتطلب تسجيل صوت الميكروفون (بما في ذلك audio.record) أيضا الإذن screen.record.microphone, ويتطلب تسجيل الصوت المشغل أيضا الإذنين screen.capture و screen.record.playback
- `ميزة` تطابق host.speech.prepare / prepareAsync / release و host.speech.resident وحدة speech في سكربتات AutoJs6 (يتطلب AutoJs6 6.8.1 أو أحدث وإصدارا من 3-Macaw Speech يدعم التحميل المسبق وكلمة التنبيه الدائمة): تحمّل prepare محركات الكلام مسبقا, ومع keepLoaded تبقى محمّلة بعد انتهاء السكربت, وتعيد release المحركات المحتفظ بها; تقرأ host.speech.resident كلمات التنبيه الدائمة وإجراءاتها وتكتبها, وتشغّل التنبيه الدائم أو توقفه, وتستقبل مرات الاكتشاف عبر on('hit'); يكفي إذن speech.control الحالي, وتُعاد كل النتائج على شكل Promise, وعندما لا تدعمها الإضافة أو AutoJs6 تُرفض الاستدعاءات بـ FEATURE_UNAVAILABLE وتكون قيمة host.speech.resident.enabled هي false
- `ميزة` يطابق host.pdf وحدة pdf في سكربتات AutoJs6 (يتطلب 3-Paper PDF 1.0.0 أو أحدث و AutoJs6 6.8.1 أو أحدث): قراءة المعلومات والنص والفهرس والصور والبحث وتحويل الصفحات إلى صور ودمج الصفحات (يحدد displayNames في الخيارات عنوان كل ملف في الفهرس) وتقسيمها واستخراجها وحذفها وإعادة ترتيبها وتدويرها وإنشاء PDF من الصور أو النص أو HTML والتشفير وفك التشفير وفتح المستندات والعارض وسائر الطرق مع صيغها Async تعيد النتائج على هيئة Promise يمكن إلغاؤها عبر cancel() أو signal (AbortSignal) أو timeoutMs (بالمللي ثانية) في الخيارات (عند تحديد signal و timeoutMs معا يسري أيهما أسبق), ويستقبل onProgress في الخيارات التقدم; تعيد text القيمة {texts, pages, sources}, وتحمل مصفوفة الفهرس التي تعيدها outline أيضا الخاصية truncated, وتكون true عندما يكون الفهرس أكبر من اللازم فلا تعاد إلا بدايته, وتكتب render ملف PNG افتراضيا أو تعيد Base64 عندما تكون encoding هي 'base64', وتحمل نتائج كتابة الملفات بجانب warnings (تنبيهات بالإنجليزية) المصفوفة warningCodes, وفيها رمز ثابت لكل تنبيه لعرض نص خاص حسب الرمز (يتطلب 3-Paper PDF 1.1.0, وتكون null مع الإصدارات الأقدم); يتطلب الإذن الجديد pdf.control, ويتطلب التعرف على الصفحات عبر OCR أيضا الإذن ocr.control
- `ميزة` يضيف host.pdf طرق سكربتات AutoJs6 لقراءة النماذج وتعبئتها (forms, fillForm) والعلامة المائية (watermark) والرأس والتذييل وأرقام الصفحات (stamp) وإضافة طبقة نص (addTextLayer) والضغط (compress) وتعديل معلومات المستند (setInfo) والفهرس (setOutline) وإنشاء PDF قابل للبحث (makeSearchable) مع صيغها Async, وتتوفر أيضا في المستندات المفتوحة (يتطلب 3-Paper PDF 1.1.0 أو أحدث; مع 1.0.0 ترفض بالرمز UNSUPPORTED مع تلميح للترقية); تستخدم هذه الطرق الإذن pdf.control, وتتطلب makeSearchable أيضا الإذن ocr.control; الحقول المسماة signal أو timeoutMs في values الخاصة بالطريقة fillForm تعبأ كحقول في النموذج ولا تعد خيارات إلغاء
- `ميزة` تمرر وسائط host.pdf التي تتجاوز 32 KiB إلى AutoJs6 تلقائيا عبر ملف مؤقت خاص بالإضافة, فيمكن إعادة كتابة فهرس طويل أو إنشاء PDF من نص طويل; تصل الوسائط إلى نحو 16 MiB, وما يتجاوز ذلك يفشل بخطأ يذكر الحد (يتطلب AutoJs6 6.8.1 أو أحدث)
- `ميزة` يطابق host.xlsx وحدة xlsx في سكربتات AutoJs6 (يتطلب 3-Tally Sheet 1.0.0 أو أحدث و AutoJs6 6.8.1 أو أحدث): قراءة جداول xlsx و xls و csv و tsv وكتابتها وإلحاق الصفوف وتحويل الصيغ والدمج والتقسيم وإزالة التكرار والتشفير وفك التشفير وفتح المصنفات لتحرير الخلايا والأنماط ودمج الخلايا والتنسيق الشرطي والتحقق من صحة البيانات والكتابة المتدفقة للجداول الكبيرة وفتح عارض الجداول وسائر الطرق مع صيغها Async تعيد النتائج على هيئة Promise يمكن إلغاؤها عبر cancel(), ويستقبل onProgress في الخيارات التقدم; تستدعي sheet.eachRow دالة لكل دفعة من الصفوف أو تقرأ الدفعات عبر for await, وتقرأ التواريخ وتكتب بصيغة Date; يتطلب الإذن الجديد xlsx.control الذي يغطي القراءة وكتابة الملفات والعارض
- `ميزة` تملك أوراق host.xlsx الخصائص الحية index و rows و cols و dimension كما في سكربتات AutoJs6, وتعيد كل قراءة Promise بالقيمة الحالية; وتملك جلسات عارض الجداول أعضاء الأحداث نفسها كما في سكربتات AutoJs6 (emit و emitSticky و prependListener و listeners و setMaxListeners وغيرها); وفي الكتابة المتدفقة تنفذ الاستدعاءات غير المنتظرة بترتيب السكربت أيضا, وبعد فشل إرسال أو إلغائه عبر cancel() لا يعاد إرسال إلا الصفوف التي لم تقبلها الإضافة بعد, فلا يكتب أي صف مرتين
- `ميزة` تضيف host.xlsx طرق سكربتات AutoJs6 لتعبئة القوالب (fill) وتحويل الجداول إلى صور (renderImage, وتعمل أيضا على الأوراق المفتوحة) وإضافة مخططات الورقة وقراءتها وتعديلها وحذفها (addChart و charts و updateChart و removeChart) وإضافة المخططات أثناء الكتابة المتدفقة (writer.addChart) مع صيغها Async (يتطلب 3-Tally Sheet 1.1.0 أو أحدث; مع 1.0.x ترفض بالرمز UNSUPPORTED مع تلميح للترقية); عند عدم تحديد مسار الإخراج تعيد renderImage صورة مثل صور host.images, وتحرر باستخدام host.images.recycle; يكفي هذه الطرق أيضا الإذن xlsx.control وحده; مع 3-Tally Sheet 1.1.0 يمكن أيضا قراءة جداول ods وكتابتها (عدا الكتابة المتدفقة)
- `ميزة` يحمل XlsxError في host.xlsx الخصائص cause و sheet و ref عند معرفتها, كما في سكربتات AutoJs6; وعندما ترفض renderImage بالرمز LIMIT_EXCEEDED لتجاوز حدود الصورة الواحدة تعطي الخاصية maxScale أكبر قيمة scale تتسع لها الصورة
- `ميزة` الخيار format للطريقة host.xlsx.fill, لتحديد صيغة الإخراج (xlsx أو xlsm أو xls أو ods), وله الأولوية على امتداد مسار الإخراج
- `تحسين` لا يحتسب جلب إطارات تحليل الكاميرا وإعادة تدويرها ضمن حد 1024 استدعاء للمضيف في كل تنفيذ, فلا يتوقف التحليل الطويل بسببه
- `تحسين` لا تحتسب الاستدعاءات التي تتحقق من التقدم والنتائج أثناء التسجيل والمعالجة ضمن حد 1024 استدعاء للمضيف في كل تنفيذ, فلا يتوقف التسجيل أو المعالجة الطويلة بسببها
- `تحسين` تمت مطابقة تعريفات TypeScript لـ host.video / host.audio (المولدة من تعريفات إضافة Node.js) مع خيارات 3-Slate Studio بندا بندا: لخيارات كل طريقة ونتائجها ولحقول المخطط الزمني في compose أنواع دقيقة يستطيع المحرر اقتراحها والتحقق منها; وحذفت من التعريفات الصيغ التي لا تقبلها الإضافة (صيغة webp في frames, و height في frame / thumbnail, وسلسلة dither في toGif), وأصبح flip يقبل both; وعند عدم تحديد الحجم يأخذ host.video.record حجما افتراضيا يناسب مرمزات H.264 في الجهاز
- `تحسين` يتضمن تعريف TypeScript لـ host.images.getScreenCaptureOptions الآن الخاصيتين shared و participants (يتطلب AutoJs6 6.8.1 أو أحدث), وهما تبينان ما إذا كان هذا التنفيذ يتشارك جلسة التقاط الشاشة مع سكربتات أو عمليات تنفيذ أو صفحات ويب أخرى وعدد المشاركين الحاليين في الجلسة
- `تحسين` تتضمن تعريفات TypeScript لـ host.speech (المولدة من تعريفات إضافة Node.js) الآن الخيارات والحقول الجديدة في ⁨3-Macaw Speech⁩ 1.7.0 (يتطلب AutoJs6 6.8.1 أو أحدث): الخيار timestamps للتعرف و listen و thenListen في wake مع الكلمات ذات التوقيت words في النتائج, و autoYield في wake (التخلي عن الميكروفون أثناء تسجيل تطبيق آخر), و autoYield في host.speech.resident.set والحقلين paused / autoYield اللذين تعيدهما get, ورمز الخطأ MICROPHONE_BUSY, وأسماء الميزات speechTimestamps و speechPause و speechAutoYield; إيقاف التنبيه مؤقتا واستئنافه متاحان في سكربتات AutoJs6 فقط, ولا توجد هذه الأعضاء في host.speech
- `تحسين` في التطبيقات المحزمة بواسطة AutoJs6 6.8.1 أو أحدث لا تتوفر host.gallery و host.camera و host.terminal و host.installer و host.plugins.tools و host.yolo (فهذه الوحدات متاحة في AutoJs6 فقط), وتتصرف كما في سكربتات AutoJs6: تعيد isAvailable القيمة false, وتعيد terminal.state القيمة 'unavailable', وتعيد installer.status القيمة {available: false, reason}, وتعيد installer.authorizer.available و plugins.tools.list / providers مصفوفة فارغة, وتُرفض بقية الدوال بـ PACKAGED_APP_UNAVAILABLE, سواء كانت الإضافة المقابلة مثبتة على الجهاز أم لا
- `تحسين` في التطبيقات المحزمة بواسطة AutoJs6 6.8.1 أو أحدث يمكن لـ host.video / host.audio التسجيل فقط, ولا يبقى من host.files.batchRename سوى دوال السجل (تحتاج المعالجة وإعادة التسمية إلى إضافات لا تُستخدم إلا في AutoJs6), ويكون السلوك كما في سكربتات AutoJs6: تعيد isAvailable في video / audio القيمة false, وتعيد cancelAll القيمة 0, وتعيد batchRename.isAvailable القيمة false, وتعيد history مصفوفة فارغة, وتعيد deleteHistory القيمة false, وتعيد clearHistory القيمة 0, وتُرفض undo بـ UNDO_UNAVAILABLE, وتُرفض بقية الدوال بـ PACKAGED_APP_UNAVAILABLE, سواء كانت الإضافة المقابلة مثبتة على الجهاز أم لا
- `تحسين` إعادة كتابة تعليمات الاستخدام في مركز الإضافات في خمسة أقسام: البدء, والميزات الرئيسية, والاستخدام في السكربتات, والمتطلبات, والأسئلة الشائعة
- `تحسين` روابط وثائق AutoJs6 في تعليمات الاستخدام في مركز الإضافات وفي README وفي تعليقات تعريفات TypeScript (host-client.d.mts) تشير الآن إلى GitHub Pages (supermonster003.github.io/AutoJs6-Documentation)

#### v0.22.0

_2026/11/01_

- `ميزة` يمكن لـ Bun.file و node:fs قراءة التخزين المشترك والكتابة فيه (مثل /sdcard): تعلن الإضافة الآن إذن "الوصول إلى جميع الملفات" الذي يجب تفعيله في إعدادات النظام; عند ظهور EACCES / EPERM للتخزين المشترك, يعرض AutoJs6 تنبيها يتيح فتح صفحة الإعدادات مرة واحدة كحد أقصى لكل تنفيذ, دون تغيير الخطأ نفسه
- `ميزة` تطابق دوال host util, species, s13n, cvt, fmt, jsox, pinyin ودوال البيانات العامة سكربتات AutoJs6
- `ميزة` تطابق أعضاء host colors / Color, files, zip, mime, مسجل التوقيت, storages و mediainfo سكربتات AutoJs6; الدوال العامة open, Color, axios, dayjs, pangu, cheerio و i18n
- `ميزة` تطابق وحدات host app, shell, shizuku و ShellProcess سكربتات AutoJs6 وتعيد النتائج على هيئة Promise
- `ميزة` تطابق أعضاء host autojs, installer, memory, settings, sysprops, powerManager, engines, plugins, dialogs.build وامتدادات notifications سكربتات AutoJs6; يثبت host.global.install() دوال النظام العامة و R على globalThis
- `ميزة` تطابق أعضاء host device, sensors و media سكربتات AutoJs6
- `ميزة` تطابق أعضاء host ui, floaty, web, compose, terminal, toast و console سكربتات AutoJs6 وتعرض الواجهات في AutoJs6; تتطلب الأذونات الجديدة terminal.control, floaty.control, floaty.raw و floaty.touch
- `ميزة` تطابق أعضاء host automator, auto, keys, ocr, barcode, qrcode, yolo, threads, continuation, timers, selector ومستمعات المفاتيح واللمس في events سكربتات AutoJs6; تتطلب الأذونات الجديدة accessibility.service, events.touch, events.key.intercept, ocr.control, barcode.control و yolo.control
- `ميزة` أعضاء host colors.theme, gallery (يتطلب 3-Maple Image), files.batchRename (يتطلب Batch Rename), speech.speaker, speech.diarize, speech.detectLanguage و speech.tag; تتطلب الأذونات الجديدة theme.control, gallery.control و batchrename.control المعطلة افتراضيا; لا يمكن للتطبيقات المحزمة بتوقيع مستقل استدعاء 3-Maple Image أو Batch Rename
- `ميزة` توفر كائنات Flow الدالتين await() و sync(timeout), وتعيد كلتاهما Promise وتستخدمان بصيغة await chain.sync(); يؤدي تجاوز timeout (بالمللي ثانية) إلى الرفض بخطأ TIMEOUT مع استمرار التدفق كما في سكربتات AutoJs6
- `إصلاح` قد يفوت waitFor في جلسة terminal الإخراج المرتد بسرعة وينتهي بمهلة عند استدعاء write بعده مباشرة
- `إصلاح` قد يبقى منتقي الملفات مفتوحا عند استدعاء web.cancelFileChooser() مباشرة بعد chooseFiles()
- `إصلاح` لم تكن المسارات النسبية في files.open, files.toFile و zip تحل نسبة إلى دليل السكربت, مما منع العثور على الملفات المجاورة له
- `إصلاح` قد يفشل shell.exec أحيانا بخطأ ERR_STREAM_DESTROYED عند تنفيذ أمر ينتهي بسرعة شديدة
- `إصلاح` عدم استخدام أبعاد الشاشة الكاملة في WIDTH / HEIGHT وتحجيم setScreenMetrics
- `تحسين` رفع الحد الأقصى لأذونات المضيف في الطلب الواحد من 64 إلى 128
- `تحسين` تتضمن نتائج ocr كائن extras للقراءة فقط, وتشمل تصريحات الخيارات إعدادات التعرف مثل useOpenCL و mergeLine
- `تحسين` تتضمن تصريحات host.speech.models.list الحقلين updateAvailable و latestVersionCode لمعرفة توفر إصدار أحدث للنموذج المثبت (يتطلب 3-Macaw Speech 1.4.0 أو أحدث)

#### v0.21.0

_2026/10/22_

- `ميزة` التحكم في مهام ai.agent والأحداث وسياق ونتائج النصوص المسجلة في Node.js وBun وWorker, مع تفويض صريح للتطبيقات المحزمة

##### لمزيد من سجل الإصدارات

- [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/app/src/main/assets/doc/CHANGELOG-ar.md)

******

### Build والتحقق

******

يجب أن يقوم Git LFS بتحويل runtime binary المثبتتين إلى ملفات فعلية قبل التحقق أو Gradle packaging. تظهر فحوص local القياسية أدناه. يلزم JDK 17 أو أحدث و Node.js و Android SDK 36.

```powershell
node tools\bun-runtime\verify-runtime.mjs
node --test tools\bun-runtime\release\release-asset-common.test.mjs
py .python\generate_markdown.py --check
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug :app:assembleDebugAndroidTest :app:lintDebug
```

******

### الترجمة وتوليد المستندات

******

عدل JSON و Markdown template ثم شغل `py .python/generate_markdown.py`. لا تعدل README أو changelog أو plugin-instruction file المولدة يدويا. يتحقق `--check` من language shape و version alignment و localized resource و orphan artifact و generated-file drift دون كتابة ملفات.

```text
.readme/common.json
.readme/lang_*.json
.readme/template_readme.md
.readme/template_plugin_instruction.md
.changelog/lang_*.json
.changelog/template_changelog.md
.python/generate_markdown.py
app/src/main/assets/doc/CHANGELOG-*.md
app/src/main/res/values*/strings.xml
app/src/main/res/raw*/plugin_instruction.md
```

******

### الترخيص

******

كود plugin مرخص بموجب [Mozilla Public License 2.0](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/LICENSE). تتضمن Bun executable الرسمية كود Bun المرخص بـ MIT و JavaScriptCore و WebKit المرتبطين statically بموجب LGPL-2 ومكونات أخرى بتراخيصها الخاصة. تنشر Releases المنطبقة إشعارا عاما للترخيص/relinking وassets المصدر المطابق منفصلة عن ملفات APK في Release نفسه, مع manifest قابل للقراءة آليا وSHA256SUMS تم التحقق منهما بفحوص تقنية آلية. راجع [Third-Party Notices](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md) و [LICENSE.md](https://github.com/oven-sh/bun/blob/bun-v1.4.0/LICENSE.md) المثبت لـ Bun.

******

### روابط

******

- مشروع AutoJs6: https://github.com/SuperMonster003/AutoJs6
- موقع Bun الرسمي: https://bun.sh/
- إصدار Bun المثبت: https://github.com/oven-sh/bun/releases/tag/bun-v1.4.0
- إشعارات الأطراف الخارجية: https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/THIRD_PARTY_NOTICES.md


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Bun-Runtime/blob/master/docs/16kb.md)
