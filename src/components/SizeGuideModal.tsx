import { useEffect, useState } from 'react';
import { Ruler, X } from 'lucide-react';
import { SIZE_GUIDE_ROWS } from '../data/products';
import { useStore } from '../context/StoreContext';

type MeasurementUnit = 'cm' | 'in';

function formatMeasurement(cmValue: number, unit: MeasurementUnit): string {
  if (unit === 'cm') {
    return `${cmValue}`;
  }
  const inches = Math.round((cmValue / 2.54) * 10) / 10;
  return `${inches}`;
}

export function SizeGuideModal() {
  const { isSizeGuideOpen, closeSizeGuide } = useStore();
  const [unit, setUnit] = useState<MeasurementUnit>('cm');

  useEffect(() => {
    if (!isSizeGuideOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeSizeGuide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSizeGuideOpen, closeSizeGuide]);

  if (!isSizeGuideOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#261F1D]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
      onClick={closeSizeGuide}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5DDD5] bg-[#FAF7F4] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD5] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6ECEA] text-[#9E5E5B]">
              <Ruler className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#9E5E5B]">
                ليديز ستايل · القياسات المعتمدة
              </p>
              <h2
                id="size-guide-title"
                className="font-display text-xl font-bold text-[#261F1D]"
              >
                دليل المقاسات النسائية
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSizeGuide}
            aria-label="إغلاق دليل المقاسات"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD5] bg-white text-[#261F1D] transition-colors hover:border-[#9E5E5B] hover:text-[#9E5E5B]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Unit Switcher */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#635652]">
            جميع القياسات تقريبية وقد تختلف بمقدار ١ – ٢ سم حسب نوع القماش.
          </p>

          <div
            className="inline-flex rounded-lg border border-[#E5DDD5] bg-white p-1"
            role="group"
            aria-label="وحدة القياس"
          >
            <button
              type="button"
              onClick={() => setUnit('cm')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                unit === 'cm'
                  ? 'bg-[#9E5E5B] text-white'
                  : 'text-[#635652] hover:text-[#261F1D]'
              }`}
            >
              سنتيمتر (سم)
            </button>
            <button
              type="button"
              onClick={() => setUnit('in')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                unit === 'in'
                  ? 'bg-[#9E5E5B] text-white'
                  : 'text-[#635652] hover:text-[#261F1D]'
              }`}
            >
              إنش (in)
            </button>
          </div>
        </div>

        {/* Measurements Table */}
        <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5DDD5] bg-white">
          <table className="w-full min-w-[460px] text-right text-sm">
            <thead>
              <tr className="border-b border-[#E5DDD5] bg-[#F3EDE7] text-xs font-semibold text-[#261F1D]">
                <th className="px-4 py-3">المقاس</th>
                <th className="px-4 py-3">
                  محيط الصدر ({unit === 'cm' ? 'سم' : 'إنش'})
                </th>
                <th className="px-4 py-3">
                  محيط الخصر ({unit === 'cm' ? 'سم' : 'إنش'})
                </th>
                <th className="px-4 py-3">
                  محيط الورك ({unit === 'cm' ? 'سم' : 'إنش'})
                </th>
                <th className="px-4 py-3">
                  طول القطعة ({unit === 'cm' ? 'سم' : 'إنش'})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DDD5]">
              {SIZE_GUIDE_ROWS.map((row) => (
                <tr
                  key={row.size}
                  className="transition-colors hover:bg-[#FAF7F4]"
                >
                  <td className="px-4 py-3 font-semibold text-[#9E5E5B] tabular-nums">
                    {row.size}
                  </td>
                  <td className="px-4 py-3 text-[#261F1D] tabular-nums">
                    {formatMeasurement(row.bustCm, unit)}
                  </td>
                  <td className="px-4 py-3 text-[#261F1D] tabular-nums">
                    {formatMeasurement(row.waistCm, unit)}
                  </td>
                  <td className="px-4 py-3 text-[#261F1D] tabular-nums">
                    {formatMeasurement(row.hipCm, unit)}
                  </td>
                  <td className="px-4 py-3 text-[#261F1D] tabular-nums">
                    {formatMeasurement(row.lengthCm, unit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Helpful Measurement Guide Note */}
        <div className="mt-5 rounded-xl border border-[#E5DDD5] bg-[#F3EDE7] p-4 text-xs leading-relaxed text-[#635652]">
          <strong className="font-semibold text-[#261F1D]">
            طريقة أخذ القياس الصحيحة:
          </strong>{' '}
          استخدمي شريط قياس مرن وأنتِ ترتدين ملابس خفيفة. قيسي محيط الصدر عند
          أعرض منطقة، ومحيط الخصر عند أضيق جزء من الخصر، ومحيط الورك عند أعرض
          نقطة. إذا كان قياسكِ بين مقاسين، ننصح باختيار المقاس الأكبر لراحة
          أفضل.
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={closeSizeGuide}
            className="h-10 rounded-lg bg-[#261F1D] px-6 text-sm font-medium text-white transition-colors hover:bg-[#3A312E]"
          >
            فهمت، إغلاق
          </button>
        </div>
      </div>
    </div>
  );
}
