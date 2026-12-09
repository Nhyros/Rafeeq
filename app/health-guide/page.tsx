import { BookOpen, HeartHandshake, Ruler, Syringe } from "lucide-react";

const resources = [
  {
    title: "الرضاعة وتغذية الرضيع",
    publisher: "منظمة الصحة العالمية",
    description:
      "معلومات عن الرضاعة الطبيعية والتغذية التكميلية للرضع وصغار الأطفال.",
    href: "https://www.who.int/ar/news-room/fact-sheets/detail/infant-and-young-child-feeding",
    icon: HeartHandshake,
  },
  {
    title: "التطعيمات",
    publisher: "منظمة الصحة العالمية",
    description:
      "معلومات عامة عن التمنيع وأهميته. للجدول المعتمد في الأردن، راجعي وزارة الصحة أو المركز الصحي.",
    href: "https://www.who.int/ar/news-room/fact-sheets/detail/immunization-coverage",
    icon: Syringe,
  },
  {
    title: "نمو الطفل",
    publisher: "منظمة الصحة العالمية",
    description:
      "معايير ومخططات نمو الأطفال، تشمل الطول والوزن ومراحل النمو الحركي.",
    href: "https://www.who.int/tools/child-growth-standards/standards",
    icon: Ruler,
  },
  {
    title: "رعاية الطفل",
    publisher: "منظمة الأمم المتحدة للطفولة (اليونيسف)",
    description:
      "مواد للأهل عن رعاية الطفل والتواصل واللعب ونصائح للوالدين الجدد.",
    href: "https://www.unicef.org/parenting/ar/رعاية-الطفل",
    icon: BookOpen,
  },
];

export default function HealthGuidePage() {
  return (
    <section className="w-full max-w-[800px] justify-self-center self-center px-6 py-12 max-[720px]:px-5">
      <header className="mb-7">
        <p className="mb-2 mt-0 font-bold text-palette-medicalTeal">
          مصادر موثوقة للأم
        </p>
        <h1 className="m-0 text-3xl font-extrabold text-palette-ink">
          دليل صحة الأم والطفل
        </h1>
        <p className="mb-0 mt-3 leading-7 text-palette-muted">
          معلومات مختارة من منظمة الصحة العالمية واليونيسف لمساعدتك في الوصول
          إلى إرشادات موثوقة.
        </p>
      </header>

      <aside className="mb-5 rounded-2xl border border-palette-border bg-white p-5 leading-7 text-palette-ink">
        <h2 className="m-0 text-lg font-bold">التغذية في بداية الحياة</h2>
        <p className="mb-0 mt-2 text-palette-muted">
          توصي منظمة الصحة العالمية واليونيسف بالرضاعة الطبيعية الخالصة خلال
          الأشهر الستة الأولى، ثم إدخال أغذية تكميلية مناسبة مع استمرار الرضاعة.
          اطلعي على المصدر للتفاصيل والاستثناءات.
        </p>
        <a
          href="https://www.who.int/ar/news-room/fact-sheets/detail/infant-and-young-child-feeding"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-block font-bold text-palette-medicalTeal no-underline hover:underline"
        >
          منظمة الصحة العالمية: تغذية الرضع وصغار الأطفال
        </a>
      </aside>

      <div className="grid gap-4 sm:grid-cols-2">
        {resources.map(({ title, publisher, description, href, icon: Icon }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-palette-border bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-palette-paleSage p-2.5 text-palette-medicalTeal">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h2 className="m-0 text-xl font-bold text-palette-ink">{title}</h2>
            </div>
            <p className="mb-4 mt-3 leading-7 text-palette-muted">
              {description}
            </p>
            <p className="mb-3 mt-auto text-sm font-bold text-palette-muted">
              {publisher}
            </p>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-palette-medicalTeal no-underline hover:underline"
            >
              قراءة المصدر
            </a>
          </article>
        ))}
      </div>

      <aside className="mt-5 rounded-2xl bg-amber-50 p-5 leading-7 text-amber-950">
        <h2 className="m-0 text-lg font-bold">مصدر محلي في الأردن</h2>
        <p className="mb-3 mt-2">
          تحققي من الإرشادات والجدول الوطني الأحدث لدى وزارة الصحة أو المركز
          الصحي، خصوصًا عند اختلاف حالة طفلك أو وجود أسئلة عن الأهلية.
        </p>
        <a
          href="https://moh.gov.jo/"
          target="_blank"
          rel="noreferrer"
          className="font-bold text-amber-950 underline"
        >
          وزارة الصحة الأردنية
        </a>
      </aside>

      <p className="mb-0 mt-5 text-sm leading-6 text-palette-muted">
        هذه الصفحة للتوعية وتسهيل الوصول إلى المصادر، ولا تُعد تشخيصًا أو بديلًا
        عن استشارة الطبيب أو مقدم الرعاية الصحية.
      </p>
    </section>
  );
}
