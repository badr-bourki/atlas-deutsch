// الصفحات الضرورية: الخصوصية، الشروط، من نحن، اتصل بنا.
import { useState } from "react";
import { FileText, Info, Mail, MessageCircle, Scale, ShieldCheck } from "lucide-react";
import { supabaseConfigured } from "./supabase";

export type InfoPage = "privacy" | "terms" | "about" | "contact";

const CONTACT_EMAIL = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim();

function Shell({ icon: Icon, title, intro, children }: {
  icon: typeof Info; title: string; intro: string; children: React.ReactNode;
}) {
  return (
    <article className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="zellige bg-[var(--panel)] p-6 text-[var(--panel-text)] sm:p-8">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[var(--gold)]">
          <Icon size={28} />
        </span>
        <h1 className="font-display mt-4 text-3xl font-black">{title}</h1>
        <p className="mt-1 font-bold leading-relaxed opacity-90">{intro}</p>
      </div>
      <div className="space-y-5 p-6 leading-relaxed sm:p-8">{children}</div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-black">{title}</h2>
      <div className="mt-1 space-y-2 text-[var(--dim)]">{children}</div>
    </section>
  );
}

export function InfoPageView({ page, onCommunity, onTrain }: {
  page: InfoPage;
  onCommunity: () => void;
  onTrain: () => void;
}) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  if (page === "privacy") {
    return (
      <Shell icon={ShieldCheck} title="سياسة الخصوصية"
        intro="شنو كنجمعو، علاش، وكيفاش تقدر تتحكم في بياناتك في Atlas Deutsch.">
        <Section title="التدرب كزائر">
          <p>تقدر تتصفح وتتدرب بلا حساب. في وضع الزائر ما كنحتاجوش اسمك ولا بريدك، وبعض علامات المراجعة وإعدادات الصوت تقدر تتحفظ في متصفح جهازك فقط.</p>
        </Section>
        <Section title="بيانات الحساب والتقدم">
          <p>إلا أنشأتي حسابًا، كنحفظو البريد والاسم المعروض وإعداداتك ونتائج التمارين والمحاكاة ودفتر الأخطاء ونصوص Schreiben المصححة وملفات PDF اللي رفعتي بنفسك. كل طالب كيشوف بياناته هو فقط، وقاعدة البيانات محمية بسياسات وصول لكل مستخدم.</p>
        </Section>
        <Section title="ميزات الذكاء">
          <p>ملي تستعمل تصحيح Schreiben أو تقييم Sprechen أو مساعد أطلس أو ياسمين، النص اللي كتبتي أو قلتي كيتصيفط عبر خادم الموقع إلى مزود الذكاء باش يرجع ليك التصحيح. ما تصيفطش في النصوص معلومات حساسة ما عندهاش علاقة بالتمرين.</p>
        </Section>
        <Section title="الصوت والميكروفون">
          <p>صوت Hören مولّد في متصفحك. التعرف على الصوت في Sprechen، إلا فعّلتيه، كيخدم بخدمة المتصفح أو الجهاز؛ الموقع ما كيسجلش صوتك في قاعدة بياناته.</p>
        </Section>
        <Section title="ملفات تعريف الارتباط والتخزين المحلي">
          <p>كنستعملو التخزين المحلي لجلسة الدخول وإعدادات بسيطة بحال سرعة الصوت وعلامات مراجعة الزائر. ما كنبيعوش بياناتك وما كنستعملوهاش للإعلانات.</p>
        </Section>
        <Section title="حقوقك">
          <p>تقدر تبدل اسمك وإعداداتك وكلمة المرور من ملفك الشخصي، وتحذف أخطاء وملفات PDF من داخل الموقع. لطلب حذف الحساب أو نسخة من بياناتك، تواصل معنا من صفحة «اتصل بنا».</p>
        </Section>
        <p className="text-sm font-bold text-[var(--dim)]">آخر تحديث: 1 يناير 2027.</p>
      </Shell>
    );
  }

  if (page === "terms") {
    return (
      <Shell icon={Scale} title="شروط الاستعمال"
        intro="قواعد بسيطة وواضحة لاستعمال Atlas Deutsch للتحضير لامتحان telc.">
        <Section title="طبيعة المنصة">
          <p>Atlas Deutsch منصة تحضير مستقلة من صنع طلبة مغاربة. هي غير رسمية وغير مرتبطة بـ telc ولا بأي معهد امتحان، وما كتضمنش النجاح؛ النقاط التقديرية والمحاكاة للتدريب فقط.</p>
        </Section>
        <Section title="الحساب والاستعمال العادل">
          <p>التدرب الأساسي مجاني للزائر. الحساب شخصي لحفظ تقدمك واستعمال ميزات الذكاء ضمن حدود معقولة. ما تستعملش الموقع للإساءة أو محاولة اختراق حسابات الآخرين أو تعطيل الخدمة أو تجاوز حدود الذكاء.</p>
        </Section>
        <Section title="المحتوى والملفات">
          <p>التمارين والشروح والنماذج للدراسة الشخصية. ملفات PDF اللي كترفعها كتبقى مسؤوليتك: ارفع غير الملفات اللي عندك حق استعمالها، وما تنشرش عبر الموقع محتوى يضر بحقوق الآخرين.</p>
        </Section>
        <Section title="الذكاء والصوت المولّد">
          <p>تصحيحات الذكاء وتقييماته تقديرية وقد تخطئ، وصوت Hören مولّد وليس تسجيل امتحان رسميًا. راجع دائمًا القواعد والمواعيد والشروط عند جهة الامتحان الرسمية قبل التسجيل.</p>
        </Section>
        <Section title="توقف أو تغيير الخدمة">
          <p>نقدرو نطوّرو الموقع أو نبدلو ميزات أو نوقفو خدمة مؤقتًا للصيانة أو بسبب حدود الخطط المجانية. غادي نحاولو نحافظو على حسابات الطلبة وتقدمهم قدر الإمكان.</p>
        </Section>
        <p className="text-sm font-bold text-[var(--dim)]">آخر تحديث: 1 يناير 2027.</p>
      </Shell>
    );
  }

  if (page === "about") {
    return (
      <Shell icon={Info} title="من نحن"
        intro="Atlas Deutsch — من جبال الأطلس حتى برلين، خطوة بخطوة وبشرح الدارجة.">
        <Section title="علاش بنينا Atlas Deutsch؟">
          <p>لأن التحضير لامتحان telc B1 وB2 خاصو يكون بنظام الامتحان نفسه، لا بتمارين مبعثرة. هنا كل قسم مرتب بأجزائه ونقاطه ومؤقتاته: Lesen وSprachbausteine وHören وSchreiben وSprechen، مع محاكاة كاملة من 300 نقطة وقاعدة 60٪ لكل جزء.</p>
        </Section>
        <Section title="شنو كيميز المنصة؟">
          <p>شرح بالدارجة المغربية، أطلس الأسد مرشدك داخل التمارين، ياسمين شريكتك في المحادثة، حزم حفظ بالمحاور، دفتر أخطاء، ومواضيع Sprechen ظاهرة قبل ما تبدأ التدرب. الزائر يتدرب مجانًا، والحساب لحفظ التقدم والمزامنة واستعمال الذكاء.</p>
        </Section>
        <Section title="هوية مغربية، هدف ألماني">
          <p>اللوغو «قمة أطلس» كيجمع حرف A على شكل قمم جبال الأطلس وكتابًا مفتوحًا ونجمة زليج مغربية، بأزرق ليلي وزمردي وتراكوتا وذهبي زعفراني. الهوية مغربية، والطريق نحو شهادة ألمانية.</p>
        </Section>
        <button onClick={onTrain} className="rounded-full bg-[var(--accent)] px-6 py-3 font-black text-[var(--on-accent)] shadow">
          ابدأ التدرب مجانًا
        </button>
      </Shell>
    );
  }

  return (
    <Shell icon={Mail} title="اتصل بنا"
      intro="سؤال على تمرين، مشكل في حسابك، أو اقتراح لتطوير Atlas Deutsch؟">
      <Section title="مجموعة المجتمع">
        <p>أسرع طريق للتعاون والاستفسارات وشركاء Sprechen هي مجموعة واتساب. المجموعة قيد الإنشاء، والرابط غادي يظهر هنا وفي صفحة المجتمع فور جاهزيته.</p>
        <button onClick={onCommunity}
          className="mt-2 flex items-center gap-2 rounded-full bg-[#147a3f] px-6 py-3 font-black text-white shadow">
          <MessageCircle size={19} /> صفحة المجتمع وواتساب
          <span className="rounded-full bg-white/25 px-2 text-xs">قريبًا</span>
        </button>
      </Section>
      <Section title="رسالة مكتوبة">
        {CONTACT_EMAIL ? (
          <>
            <p>اكتب رسالتك وغادي تفتح في تطبيق بريدك جاهزة للإرسال.</p>
            <div className="space-y-3">
              <input value={subject} onChange={(e) => setSubject(e.target.value)}
                aria-label="موضوع الرسالة" placeholder="موضوع الرسالة"
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-bold text-[var(--text)] outline-none focus:border-[var(--accent)]" />
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6}
                aria-label="نص الرسالة" placeholder="شنو المشكل أو الاقتراح؟ إلا كان على تمرين، اكتب المستوى والقسم وعنوان التمرين."
                className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 font-bold text-[var(--text)] outline-none focus:border-[var(--accent)]" />
              <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject || "Atlas Deutsch")}&body=${encodeURIComponent(message)}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-black text-[var(--on-accent)] shadow">
                <Mail size={18} /> إرسال بالبريد
              </a>
            </div>
          </>
        ) : (
          <p className="flex items-start gap-2 rounded-3xl bg-[var(--surface2)] p-4 font-bold">
            <FileText size={20} className="mt-0.5 shrink-0 text-[var(--terra)]" />
            بريد التواصل ما تضبطش بعد في إعدادات الموقع، لذلك ما غاديش نخليوك تكتب رسالة تضيع.
            استعمل صفحة المجتمع دابا، وغادي يظهر البريد هنا ملي يضبطه صاحب الموقع.
          </p>
        )}
      </Section>
      <Section title="مشكل في الحساب؟">
        {supabaseConfigured ? (
          <p>إلا نسيتي كلمة المرور أو ما وصلكش تأكيد البريد، استعمل روابط «نسيت كلمة المرور» و«عاود إرسال تأكيد البريد» في صفحة تسجيل الدخول. ما تصيفط كلمة مرورك لأي واحد، حتى إلا قال ليك إنه من فريق الموقع.</p>
        ) : (
          <p>الحسابات ما زال ما تفعّلاتش في هاد النسخة، فما كاين حتى حساب أو كلمة مرور تضيع دابا — التدرب كزائر كامل ومجاني. ملي تفتح الحسابات، غادي تلقى روابط استعادة كلمة المرور وتأكيد البريد في صفحة تسجيل الدخول.</p>
        )}
      </Section>
    </Shell>
  );
}
