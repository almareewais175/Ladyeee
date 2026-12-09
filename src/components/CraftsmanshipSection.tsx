export function CraftsmanshipSection() {
  const pillars = [
    {
      index: '01',
      title: 'خامات طبيعية منتقاة',
      description:
        'نختار الحرير الخالص والكتان العضوي وأجود أنواع الكريب لضمان ملمس ناعم وتهوية مثالية طوال اليوم.',
    },
    {
      index: '02',
      title: 'قصات مدروسة بعناية',
      description:
        'تصاميم تراعي الانسيابية والراحة دون التنازل عن التفاصيل الكلاسيكية الهادئة في كل غرزة.',
    },
    {
      index: '03',
      title: 'تغليف فاخر وتوصيل سريع',
      description:
        'تصل كل قطعة في تغليف قماشي أنيق يحافظ على رونقها، مع خدمة شحن موثوقة واستبدال مرن.',
    },
  ];

  return (
    <section
      className="border-t border-[#E5DDD5] bg-[#F3EDE7]"
      aria-label="فلسفة الدار"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#9E5E5B]">فلسفة ليديز ستايل</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-[#261F1D]">
            تصميم يدوم بهدوئه وجودته
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E5DDD5] pt-8 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-2.5">
              <span className="tabular-nums font-display text-sm font-semibold text-[#9E5E5B]">
                {pillar.index}.
              </span>
              <h3 className="font-display text-lg font-semibold text-[#261F1D]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#635652]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
