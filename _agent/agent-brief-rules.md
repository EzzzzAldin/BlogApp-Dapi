# Agent Brief Rules — قواعد الـ Agent وCode conventions وقالب الـ Brief
 
Knowledge file ٣ للـ Project · ثابت (مش بيتولّد كل أسبوع) · أي تعديل بيتسجل في آخره.
 
## ١. الغرض
 
قبل كل سيشن، الـ Agent (حالياً OpenCode + DeepSeek V4.1 Flash) بيبني **واجهات static** للمشروع من `BRIEF_S<N>.md`. بعدها الـ Stones بتضيف الداتا واللوجيك لايف. الـ Agent بيشتغل بحدود صارمة، والـ Brief بيتراجع وانت بتوافق عليه قبل ما يتنفّذ.
 
## ٢. قواعد الحماية (الأهم)
 
1. **Branch جديد:** `sN-prebuild` من آخر `master`. مفيش تعديل على `master`، ومفيش push ولا merge. مسموح commit واحد محلي على الـ branch.
2. **"مسموح يلمس" بس:** كل Brief فيه قايمة بالملفات الجديدة (بالمسار) والتعديلات على الملفات الموجودة (بالسطر أو الـ import بالظبط). أي حاجة برا القايمة **للقراءة بس**.
3. **ممنوع يمسح أو يعدّل أو ينقل أي كومنت أو كود موجود.** التعليقات بتاعتك (`// L1 => Data` وغيرها، والكود المعلّق، وكلام الشرح) محمية حتى لو شايفها قديمة أو غلط. أي تنضيف كومنتات بتعمله انت بإيدك.
4. **التعديل على الملفات الموجودة بـ edit موضعي** (استبدال سطور محددة)، مش إعادة كتابة الملف.
5. **ممنوع يضيف مكتبات** (`npm install`) ولا يغيّر `package.json` ولا إعدادات (`vite.config.js`, `eslint.config.js`, `index.css` @theme) إلا لو الـ Brief قال صراحة.
6. **ممنوع يغيّر أسماء ملفات أو فولدرات موجودة** (حتى لو فيها مسافات).
7. **لو حاجة مش واضحة** (فيجما ناقصة، تضارب في الـ Brief): يسيبها ويكتبها في تقرير آخر الرد، مش بيخمّن ولا بيخترع.
8. **التقرير في آخر الرد (مش ملف):** الملفات اللي اتعملت، وأي حاجة اتعدّلت، وأي حاجة اتساب، وأي افتراض.
## ٣. Code conventions (من الريبو)
 
- Function declaration و`export default Name;` في آخر الملف. علامات اقتباس مزدوجة وسيميكولون، Indent بمسافتين.
- ترتيب الكود جوه الـ Component: state ← effects ← handlers ← JSX. تعليق الـ Layers: `// L1 => Data` · `// L2 => Effects` · `// L3 => Logic` · `// L4 => View`. **الـ Component الـ static (من غير لوجيك) بيكتب `// L4 => View` بس.** (مقترح، عدّله لو عايز غيره.)
- Props بـ destructuring في الـ signature مع defaults. الـ Conditional بـ `{cond && (...)}`. أسماء: `isX` للـ Boolean و`handleX` للـ handlers.
- Tailwind: اسم Class دلالي الأول (`card` و`card-top` و`flash-sales` و`top-100`) وبعده الـ utilities بالترتيب: Layout ← الأبعاد ← الخلفية والظل ← النص.
- قيم Tailwind v4 الرقمية (`w-75` و`h-40.5` و`gap-1.25`)، وArbitrary values للضروري بس. الألوان من الـ `@theme` (`red-off` و`gray-800` و`gray-600`)، والخط `Lato`.
- الـ Container: `max-w-page mx-auto`.
- ألوان Arbitrary مصرّح بيها في الـ Navbar بقرار Brief سيشن ١: `bg-[#3dc47e]` (Badge) و`text-[#ff7a00]` (Menu النشط). أي لون تاني برا الـ `@theme`: يستأذن في التقرير.
- Imports: الـ assets بمسار نسبي، والـ Components من غير امتداد `.jsx`.
- الفولدرات: `components/home` و`components/product` و`components/cart` و`components/layouts` و`components/ui` و`pages` و`data`. أسماء الملفات PascalCase للـ Components.
- A11y: `alt` للصور، `button` مش `div` للـ onClick، `label` للـ inputs، `nav` و`aria-label` للأيقونات من غير نص.
- **قبل ما يكتب أي حاجة:** يقرأ `ProductCard.jsx` و`FlashSales.jsx` ويقلّد أسلوبهم.
## ٤. الـ Stack وطريقة بناء الـ UI
 
- React 19 (JSX). بدون `forwardRef` ولا `defaultProps` (الـ defaults في الـ destructuring).
- التصميم: الـ Agent بيقرا `Ecommerce.pdf` صفحة صفحة (ثابت، مش صور).
- Tailwind v4 فقط. **ممنوع مكتبات UI** (shadcn وMUI وdaisyUI وغيرها) و**ممنوع CSS خارجي** إلا لو الـ Brief قال (استثناء معلّق: `Spinner.module.css` في سيشن ٣).
- الأيقونات: SVG inline أو من `components/ui/Icons.jsx` الموجود (CartLogo, SearchIcon, HeartIcon, UserIcon, BagIcon...).
- Responsive Mobile-First: يتتشيك على ٣٧٥ و٧٦٨ و١٤٤٠.
- **الـ utilities المسموحة (مقترح، عدّله انت لأنها هتبقى المرجع في محاضراتك الجانبية):** `flex` و`grid` و`gap-*` و`items-*` و`justify-*` و`p-*` و`m-*` و`w-*` و`h-*` و`size-*` و`min-w-*` و`max-w-*` و`aspect-*` و`object-*` و`overflow-*` و`rounded-*` و`border*` و`shadow-*` و`bg-*` و`text-*` و`font-*` و`leading-*` و`hover:` و`group` / `group-hover:` و`sm:` `md:` `lg:` و`placeholder:` و`flex-1` و`shrink-0` و`flex-wrap` و`sr-only` و`lg:min-h-*` و`animate-spin`. أي utility برا القايمة: يستأذن في التقرير.
## ٥. المسموح استخدامه في الكود حسب اللي اتشرح
 
الـ Agent بيستخدم بس اللي اتشرح قبل السيشن اللي بيجهّزها:
 
| قبل سيشن | متاح |
| --- | --- |
| ١ و٢ | JSX وprops وdefaults و`map` و`key` وConditional (`&&`) و`children` و`variant` و`useState` والـ events (`onClick`) |
| ٣ | + Controlled input (`value` و`onChange`) وDerived State و`useRef` |
| ٤ لـ ٦ | + `useEffect` و`axios` (حسب اللي اتشرح) |
| ٧ فما بعد | + Router وQuery وForms وContext وCustom Hooks حسب اللي اتشرح |
 
**في الواجهات الـ static:** ممنوع `useState` ولا handlers ولا data fetching ولا أي Hook. الـ props والـ `map` فقط. الأزرار موجودة من غير `onClick`، والـ inputs من غير `value`/`onChange`.
 
## ٦. قالب الـ Brief (`BRIEF_S<N>.md`)
 
```
# BRIEF — سيشن N: <العنوان>
## الهدف
جملة واحدة: إيه اللي هيبقى موجود بعد التنفيذ.
## Branch
sN-prebuild (من master)
## المراجع
الملفين اللي يقرأهم + صفحات الفيجما/الـ PDF.
## مسموح يلمس
### ملفات جديدة
- مسار — وصف
### تعديلات على ملفات موجودة (بالظبط)
- مسار: السطر/الـ import اللي بيتغيّر وإزاي
## ممنوع (للتذكير)
حسب القواعد فوق + أي حاجة خاصة بالسيشن.
## تفاصيل كل ملف
- المسار، الـ props وdefaults، الهيكل، صفحة/Frame الفيجما، ملاحظات Responsive وA11y.
## Checklist القبول
- [ ] `npm run lint` و`npm run build` ناجحين
- [ ] `git diff master` مفيهوش أي حاجة برا "مسموح يلمس"
- [ ] مفيش كومنت اتغيّر أو اتمسح
- [ ] مفيش Hook ولا handler في الـ static
- [ ] Responsive متراجع على ٣٧٥ و٧٦٨ و١٤٤٠
- [ ] A11y (alt وbutton وlabel)
## تقرير آخر الرد
اللي اتعمل، اللي اتساب، الافتراضات.
```
 
**أين تحط الملفات:** حط `agent-brief-rules.md` وكل `BRIEF_S<N>.md` في فولدر `_agent/` في الـ root وضيفه في `.gitignore` (أو براه). وبروبمت تشغيل الـ Agent: "اقرأ `_agent/agent-brief-rules.md` و`_agent/BRIEF_S<N>.md`، ونفّذ الـ Brief بالظبط على branch `sN-prebuild`. التزم بقواعد الحماية، وما تلمسش أي حاجة برا قايمة مسموح يلمس."
 
## ٧. بروبمت الـ Bundle (شغّله في الـ Agent جوه الريبو)
 
```
اعمل ملف واحد اسمه CLAUDE_CODE_BUNDLE.txt في root المشروع. ممنوع تعدّل أي ملف تاني، ولا تعمل commit ولا تثبّت حاجة. اقرأ بس. الملف بيتبعت لـ Claude كمرجع وحيد لحالة الكود، فمتلخّصش ومتحذفش حاجة، وأي معلومة مش متأكد منها اكتب "غير مؤكد" بدل ما تخمّن.
 
الأقسام بالترتيب:
 
1) GIT
- اسم الـ branch الحالي، وكل الـ branches.
- آخر ٥ commits (hash + message).
- نتيجة `git status --short`.
 
2) VERSIONS
- محتوى package.json كامل (dependencies وdevDependencies وscripts).
- نسخة Node (`node -v`).
- محتوى vite.config.js وeslint.config.js كاملين.
 
3) TREE
- شجرة كاملة لـ src/ والـ root (من غير node_modules و.git و dist)، ومعاها حجم كل ملف بالبايت. علّم الملفات اللي حجمها ٠ بوضوح.
 
4) FILES
- محتوى كل ملف نصي في: src/ (كل الأنواع: jsx وjs وcss) وindex.html. كل ملف يبدأ بسطر `===== path =====` وينتهي بسطر فاضي.
- الأصول (png وsvg وغيرهم): اسم وحجم بس. ما عدا ملفات svg الصغيرة (أقل من 2KB) اطبع محتواها كاملاً.
- أي ملفات تعليمية أو جانبية في الـ root أو فولدرات زي lecture-test و_agent: اطبع أسماءها وأحجامها بس، من غير محتوى.
 
5) CHECKS
- شغّل `npm run lint` واطبع الـ output كامل (حتى لو فيه أخطاء).
- شغّل `npm run build` واطبع النتيجة (نجح ولا فشل، ولو فشل الـ error). امسح فولدر dist بعدها.
- متشغّلش dev server.
 
6) DIFF (لو فيه branch اسمه sN-prebuild)
- اطبع `git diff --stat master...sN-prebuild`.
- واطبع `git diff master...sN-prebuild` كامل للملفات الموجودة اللي اتعدّلت (مش الملفات الجديدة: دي بتتطبع في قسم FILES).
- واكتب بوضوح: "ملفات موجودة اتعدّلت: [...]" و"أسطر كومنتات اتمسحت أو اتعدّلت: [عدد]" (لو مفيش اكتب صفر).
 
7) NOTES
- أي حاجة لاحظتها وهي غريبة: imports مش مستخدمة، ملفات مش مستوردة من أي مكان، كود معلّق، أسماء ملفات فيها مسافات، مسارات imports مكسورة.
- ممنوع تقترح حلول أو تعدّل.
 
تجاهل .env وأي ملف فيه مفاتيح أو secrets، واكتب بس إنه موجود.
```
 
## سجل التعديلات
- **٢.٠ (٢٠٢٦-١١-٠٧):** الملف اتعمل. فيه قواعد الحماية وCode conventions (اتنقلت من STATE) وقالب الـ Brief وبروبمت الـ Bundle (اتضاف قسم DIFF).
- **٢.١ (٢٠٢٦-١١-٠٩):** الـ Agent بقى OpenCode + DeepSeek V4.1 Flash وبيقرا من `Ecommerce.pdf`. اتضاف للـ utilities: `placeholder:` و`flex-1` و`shrink-0` و`flex-wrap`. وألوان الـ Navbar الـ Arbitrary مصرّح بيها.
- **٢.٢ (٢٠٢٦-١١-١٠):** جدول "المسموح حسب اللي اتشرح" اتظبط على الترقيم الجديد (١٢ سيشن، من غير سيشن Custom Hooks).
- **٢.٣ (٢٠٢٦-١١-١٢):** اتضاف للـ utilities المسموحة `sr-only` و`lg:min-h-*` (استخدمهم الـ Agent في سيشن ٢). `bg-blue-50` متغطية أصلاً بـ `bg-*`. وجدول "المسموح حسب اللي اتشرح": `useRef` اتضافت لصف سيشن ٣ (اتشرحت في سيشن ٢).
- **٢.٤ (٢٠٢٦-١١-١٢):** اتضافت `animate-spin` للـ utilities المسموحة لاستخدامها في Spinner سيشن ٣.
 