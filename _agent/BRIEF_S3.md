# BRIEF — سيشن ٣: Posts + Comments بـ Redux Toolkit

## الهدف
بعد التنفيذ يبقى في الريبو مكوّن `Spinner` static جاهز للـ Loading، وزرار `Button` بيقبل `onClick` و`disabled`، من غير أي لوجيك ولا أي تغيير تاني.

## Branch
`s3-prebuild` (من `master`، آخر commit `c7cb773`). مفيش تعديل على `master`، ومفيش push ولا merge. مسموح commit واحد محلي.

## المراجع
- اقرأ `_agent/agent-brief-rules.md` (قواعد الحماية والـ Code conventions).
- **المشروع هنا Blog (ريبو BlogApp)، مش E-commerce.** بنود قواعد الـ Agent اللي بتتكلم عن `Ecommerce.pdf` و`ProductCard.jsx` و`FlashSales.jsx` **مش بتنطبق**.
- قبل ما تكتب أي حاجة اقرأ: `src/components/ui/Alert.jsx` و`src/components/ui/EmptyState.jsx` و`src/components/ui/Button.jsx`، وقلّد أسلوبهم (ترتيب الكلاسات، `// L4 => View`، الـ default export، علامات اقتباس مزدوجة).
- الألوان من الـ `@theme` في `src/index.css` (`text-muted` و`text-primary` وغيرهم). مفيش تصميم Figma للـ Spinner.

## مسموح يلمس

### ملفات جديدة
- `src/components/ui/Spinner.jsx` — حالة Loading static.

### تعديلات على ملفات موجودة (بالظبط)
- `src/components/ui/Button.jsx`:
  1. سطر الـ signature: ضيف `disabled = false` و`onClick` في الـ destructuring، **قبل `children`** (السطر يفضل في سطر واحد زي ما هو).
  2. بعد سطر `const blockClass = ...` ضيف سطر جديد: `const disabledClass = disabled ? "cursor-not-allowed opacity-60" : "";`
  3. جوه الـ `<button>`: ضيف `onClick={onClick}` و`disabled={disabled}` بعد `type={type}` مباشرة.
  4. في مصفوفة الـ `className`: ضيف `disabledClass` في آخرها (بعد `blockClass`).
  - غير كده **ممنوع** تلمس أي سطر في الملف.

## ممنوع (للتذكير)
- كل قواعد الحماية في `agent-brief-rules.md`: ممنوع تمسح أو تعدّل أو تنقل أي كومنت أو كود موجود (حتى الكود المعلّق وكومنتات `// L1 => Data` وغيرها).
- ممنوع تلمس أي ملف تاني، وبالذات: `PostCard.jsx` و`Feed.jsx` و`PostDetails.jsx` و`PostForm.jsx` و`Profile.jsx` و`AuthProvider.jsx` و`api.js` و`AppRouter.jsx` و`Navbar.jsx`.
- ممنوع `npm install` أو تعديل `package.json` أو `package-lock.json`. (Redux Toolkit بيتسطّب لايف في السيشن.)
- ممنوع تعمل ملفات أو كود جوه `src/store/` و`src/hooks/`، وممنوع تمسحهم أو تنقلهم (فولدرات فاضية على OneDrive).
- ممنوع أي Hook (`useState` وغيره) أو handler أو fetching في الـ `Spinner`. `onClick` في `Button` مجرد prop بيتمرّر، مش handler.
- ممنوع تغيّر `src/index.css` أو `eslint.config.js` أو `vite.config.js`.
- ممنوع `forwardRef` و`defaultProps`.
- استثناء Utilities لـ Brief ده بس: مسموح `cursor-not-allowed` و`opacity-60` و`animate-spin`. أي utility تانية برا قايمة القواعد: استأذن في التقرير.

## تفاصيل كل ملف

### `src/components/ui/Spinner.jsx`
- Props: `label = "Loading..."`.
- الهيكل: `<div role="status">` فيه أيقونة `LoaderCircle` من `lucide-react` (مع `animate-spin` و`aria-hidden="true"`) وتحتها `<span>` فيه الـ `label`.
- الشكل: عمودي، متوسّط أفقياً ورأسياً، `gap-2`، `py-10`، النص `text-sm text-muted`، الأيقونة `size-8 text-primary`.
- الكومنت: `// L4 => View` بس.
- `export default Spinner;` في آخر الملف.
- لو `LoaderCircle` مش موجودة في إصدار `lucide-react` المثبّت (1.85.0) ومفيش import شغال: **متخمّنش**، سيبها واكتبها في التقرير.
- A11y: `role="status"` على الـ div، والنص ظاهر للـ screen readers.
- Responsive: مفيش حاجة خاصة (الـ container بيتحكم في العرض).

### `src/components/ui/Button.jsx`
- الشكل النهائي للـ props: `{ variant = "primary", size = "md", type = "button", block = false, disabled = false, onClick, children }`.
- مفيش تغيير في الشكل الحالي للأزرار لما `disabled` تبقى `false`.

## Checklist القبول
- [ ] `npm run lint` و`npm run build` ناجحين (استخدم `npm.cmd` لو PowerShell بيمنع `npm`)
- [ ] `git diff master` مفيهوش غير الملفين: `Spinner.jsx` (جديد) و`Button.jsx` (٤ تعديلات بس)
- [ ] مفيش كومنت اتغيّر أو اتمسح
- [ ] مفيش Hook ولا handler ولا fetching في `Spinner`
- [ ] `src/store/` و`src/hooks/` لسه فاضيين وماتلمسوش
- [ ] A11y (`role="status"` و`aria-hidden` على الأيقونة)

## تقرير آخر الرد
(في آخر الرد، مش ملف) الملفات اللي اتعملت، اللي اتعدّل، اللي اتساب، أي افتراض، وهل `LoaderCircle` اشتغلت.
