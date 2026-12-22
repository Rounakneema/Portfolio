const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const heights = [30, 48, 42, 64, 76, 94];

function DashboardSnapshot({ proposed = false }: { proposed?: boolean }) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-1 text-xs font-semibold text-neutral-700">
        <span>{proposed ? 'Proposed edit' : 'Before'}</span>
        {proposed && <span className="rounded-full bg-[#fff2f5] px-2 py-0.5 text-[10px] text-[#9c214d]">1 change</span>}
      </div>
      <div className="rounded-xl border border-neutral-200 bg-white p-2.5 sm:p-4">
        <div className="flex items-center gap-2 border-b border-neutral-100 pb-2">
          <span className="flex size-5 shrink-0 items-center justify-center rounded bg-neutral-900 text-[10px] font-bold text-white">A</span>
          <span className="truncate text-[11px] font-semibold text-neutral-800">Acme Dashboard</span>
        </div>
        <p className="mt-3 text-xs font-semibold text-neutral-900 sm:text-sm">Good morning.</p>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {([['Users', '24,532'], ['Conversion', '3.2%']] as const).map(([label, value]) => (
            <div key={label} className="min-w-0 rounded-lg border border-neutral-100 bg-neutral-50 p-1.5 sm:p-2">
              <p className="text-[9px] text-neutral-600 sm:text-[10px]">{label}</p>
              <p className="mt-1 text-xs font-bold text-neutral-900 sm:text-sm">{value}</p>
            </div>
          ))}
        </div>
        <div className={`mt-2.5 rounded-lg border p-2 ${proposed ? 'border-[#a42050] ring-1 ring-[#a42050]/30' : 'border-neutral-200'}`}>
          <p className="text-[10px] font-semibold text-neutral-800 sm:text-xs">User growth</p>
          <div className="mt-2 flex h-20 items-end gap-1 sm:h-28 sm:gap-2" aria-hidden="true">
            {heights.map((height, i) => (
              <div key={months[i]} className="min-w-0 flex-1 rounded-t" style={{ height: height + '%', backgroundColor: proposed ? '#81766F' : '#8884D8' }} />
            ))}
          </div>
          <div aria-hidden="true" className="mt-1 grid grid-cols-6 gap-0.5 text-center text-[7px] text-neutral-600 sm:text-[9px]">
            {months.map(month => <span key={month}>{month}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

export function DizzyDiffPreview() {
  return (
    <figure id="edit-example" className="lg:col-span-7 min-w-0 scroll-mt-24">
      <figcaption className="mb-2 text-xs font-semibold text-neutral-700">Dashboard concept · not a live editor</figcaption>
      <div className="overflow-hidden rounded-2xl border border-[#ead2dd] bg-white shadow-[0_20px_50px_rgba(91,19,48,0.08)]">
        <div className="flex items-center justify-between gap-2 border-b border-[#ead2dd] px-3 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded bg-[#a42050] text-xs font-bold text-white">D</span>
            <p className="text-xs font-semibold text-neutral-900 sm:text-sm">Review a targeted edit</p>
          </div>
          <span className="text-[10px] font-medium text-[#9c214d] sm:text-xs">Awaiting approval</span>
        </div>
        <div className="bg-[#fffbfc] p-3 sm:p-5">
          <div className="mb-4 rounded-xl border border-[#ead2dd] bg-white px-3 py-2.5 text-sm">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#9c214d]">Example prompt</p>
            <p className="mt-1 text-neutral-900">Change the chart bars to warm slate. Keep everything else the same.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <DashboardSnapshot />
            <DashboardSnapshot proposed />
          </div>
          <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-[#ead2dd] pt-3 text-xs leading-relaxed">
            <p className="flex flex-wrap items-center gap-1.5 text-neutral-800">
              <span className="font-semibold">Chart color:</span>
              <span className="size-3 rounded-sm bg-[#8884D8]" aria-hidden="true" /> Indigo
              <span aria-hidden="true">→</span>
              <span className="size-3 rounded-sm bg-[#81766F]" aria-hidden="true" /> Warm slate
            </p>
            <p className="font-medium text-emerald-800">Layout, typography and data unchanged</p>
          </div>
        </div>
      </div>
    </figure>
  );
}
