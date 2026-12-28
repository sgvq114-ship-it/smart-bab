import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

const title = "كيف تعرف مقاس الباب الصحيح | سمارت باب";
const description = "عشر خطوات بسيطة تقيس فيها فتحة الباب قبل ما تطلب من سمارت باب.";

export const Route = createFileRoute("/measure")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Measure,
});

const steps = [
  ["قِس فتحة الباب", "القياس يكون لفتحة الجدار، وليس للباب القديم فقط."],
  ["قِس العرض من أكثر من مكان", "خذ العرض من الأعلى والمنتصف والأسفل."],
  ["اعتمد أصغر قياس للعرض", "إذا اختلفت القياسات، الأصغر يضمن إن الباب يدخل بالفتحة."],
  ["قِس الارتفاع من الجهتين", "من الأرض لأعلى الفتحة، يمين ويسار."],
  ["انتبه لمستوى الأرض النهائي", "إذا السيراميك أو الباركيه لم يركب بعد، احسب سماكته."],
  ["قِس سماكة الجدار", "السماكة تحدد عرض الحلق المناسب."],
  ["حدد جهة فتح الباب", "للداخل أو للخارج، ويمين أو يسار، حسب مساحة الغرفة."],
  ["انتبه للعوائق حول الباب", "مثل خزانة أو درج أو مفتاح كهرباء قريب."],
  ["لا تطلب قبل انتهاء التشطيبات", "القصارة والأرضيات ممكن تغير أبعاد الفتحة."],
  ["خلي القياس النهائي على فني", "قياسك يعطي سعراً تقديرياً، والقياس النهائي يمنع أي خطأ."],
] as const;

function Measure() {
  return (
    <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_1.7fr] lg:py-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h1 className="text-4xl leading-normal font-semibold">كيف تعرف مقاس الباب الصح؟</h1>
        <p className="mt-3 max-w-md text-lg leading-relaxed text-muted-foreground">
          تحتاج متر قياس وورقة. سجل كل رقم بالسنتيمتر.
        </p>
        <Button asChild className="mt-7 h-12 px-6 text-base">
          <Link to="/quote">أرسل قياساتك</Link>
        </Button>
      </div>
      <ol className="border-t border-input">
        {steps.map(([heading, text], index) => (
          <li key={heading} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-input py-6">
            <span className="font-display text-2xl font-semibold text-gold-deep tabular-nums">
              {index + 1}
            </span>
            <div>
              <h2 className="text-xl font-semibold">{heading}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
