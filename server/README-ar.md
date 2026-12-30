# إعداد السيرفر (مرة واحدة)

1. **مفتاح Gemini:** افتح aistudio.google.com ← Get API key.
2. **Supabase:** اعمل حساب ومشروع مجاني على supabase.com.
3. **قاعدة البيانات:** SQL Editor ← الصق `supabase/migrations/001_ai_usage.sql` ← Run.
4. **الوظيفة:** Edge Functions ← Deploy a new function ← Via Editor، اسمها `ai`، الصق `supabase/functions/ai/index.ts` ← Deploy.
5. **السر:** Edge Functions ← Secrets ← `GEMINI_API_KEY` = المفتاح.
6. ابعت للمبرمج: **Project URL** و **anon key** (أو publishable key) بس. متبعتش مفتاح Gemini ولا service_role.

اختياري: أسرار `PER_DEVICE` (15) و `PER_DAY` (200) و `GEMINI_MODEL`.

## لازم تعرف
- الحصة المجانية: Google ممكن تستخدم المحتوى المبعوت لتحسين منتجاتها، وممكن يراجعه بشر.
- شروط الحصة المجانية ما تسمحش بتقديمها لمستخدمين في أوروبا وبريطانيا وسويسرا.
- مشروع Supabase المجاني بيقف بعد أسبوع من غير استخدام، وتشغّله تاني من لوحة التحكم.
