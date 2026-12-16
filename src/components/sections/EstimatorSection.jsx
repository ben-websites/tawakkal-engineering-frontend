import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Building2,
  Calculator,
  CheckCircle2,
  Fuel,
  MessageCircle,
  Sun,
} from 'lucide-react';
import { useSite } from '../../context/SiteContext';
import { PillButton } from '../ui/PillButton';
import { Reveal } from '../ui/MotionPrimitives';

const PLOT_OPTIONS = [
  { id: '120', label: '120 Sq Yd', sqft: 2100 },
  { id: '240', label: '240 Sq Yd', sqft: 3600 },
  { id: '400', label: '400 Sq Yd', sqft: 5200 },
  { id: '500', label: '500 Sq Yd', sqft: 6200 },
];

const BUILD_SCOPES = [
  {
    id: 'grey',
    en: 'Grey Structure',
    ur: 'گرے اسٹرکچر',
    minRate: 2850,
    maxRate: 3250,
    specs: [
      'Grade-60 deformed steel & 1:2:4 vibrated RCC',
      'Anti-termite soil barrier & bitumen DPC waterproofing',
      'Block/brick masonry, internal/external plaster & water tanks',
      'Concealed electrical & plumbing rough-in conduits',
    ],
  },
  {
    id: 'turnkey',
    en: 'Executive Turnkey',
    ur: 'مکمل ٹرن کی تعمیر',
    minRate: 5100,
    maxRate: 5900,
    specs: [
      'Complete Grey Structure with Grade-60 steel & pond curing',
      'Porcelain tiling, modern kitchens, wardrobes & solid woodwork',
      'Complete labeled DB electrical wiring & branded sanitary fittings',
      'Weather-shield exterior facade & roof heat/waterproofing',
    ],
  },
  {
    id: 'renovation',
    en: 'Full Renovation',
    ur: 'مکمل تزئین و آرائش',
    minRate: 1850,
    maxRate: 2600,
    specs: [
      'Structural inspection, layout remodeling & seepage treatment',
      'New flooring, modern washrooms, kitchen & false ceilings',
      'Complete electrical rewiring & phase load balancing',
      'Interior & exterior architectural paint and facade facelift',
    ],
  },
];

const SOLAR_SIZES = [
  { kw: 5, monthlyUnits: '600 – 700', cashMin: '0.75M', cashMax: '1.15M' },
  { kw: 10, monthlyUnits: '1,200 – 1,400', cashMin: '1.35M', cashMax: '2.10M' },
  { kw: 15, monthlyUnits: '1,800 – 2,100', cashMin: '1.95M', cashMax: '2.95M' },
  { kw: 30, monthlyUnits: '3,600 – 4,100', cashMin: '3.70M', cashMax: '5.20M' },
];

const INDUSTRIAL_SCOPES = [
  {
    id: 'petrol-build',
    en: 'New Petrol Pump Civil & Forecourt Build',
    ur: 'نئے پیٹرول پمپ کی مکمل سول تعمیر',
    specs: [
      'Waterproofed RCC underground storage tank (UST) chambers',
      'Heavy-load Grade-60 steel canopy pad foundations & anchor bolts',
      'Reinforced dispenser islands, rigid forecourt slab & oil-trap drains',
      'Sales building, tuck shop, LED canopy wiring & copper earthing',
    ],
  },
  {
    id: 'calibration',
    en: 'Petrol Pump Calibration & Technical Servicing',
    ur: 'پیٹرول پمپ کیلیبریشن اور تکنیکی سروسنگ',
    specs: [
      'Precision volumetric prover accuracy verification per nozzle',
      'Flow meter, pulser, solenoid valve & pumping unit diagnostics',
      'Underground tank dip-chart verification & water-finding audit',
      'Scheduled preventive servicing for single or multi-site networks',
    ],
  },
  {
    id: 'switchgear',
    en: 'Commercial Switchgear, MDB & ATS Electrical',
    ur: 'کمرشل سوئچ گیئر، ایم ڈی بی اور اے ٹی ایس',
    specs: [
      'Fabricated Main Distribution Board (MDB) with solid copper busbars',
      'Labeled MCCB/MCB breakers, surge protection & 3-phase balancing',
      'Automatic Transfer Switch (ATS) backup generator integration',
      'Dedicated low-resistance copper earthing bores & megger testing',
    ],
  },
];

const KARACHI_AREAS = [
  'DHA / Clifton',
  'Gulshan / Johar',
  'PECHS / Bahadurabad',
  'Scheme 33 / Bahria',
  'Super / National Highway',
  'SITE / Korangi Industrial',
];

function formatMillions(amount) {
  return `PKR ${(amount / 1_000_000).toFixed(2)}M`;
}

export function EstimatorSection() {
  const { i18n } = useTranslation();
  const { settings } = useSite();
  const lang = i18n.language;

  const [tab, setTab] = useState('construction'); // 'construction' | 'solar' | 'industrial'
  const [area, setArea] = useState(KARACHI_AREAS[0]);

  // Construction state
  const [plotId, setPlotId] = useState('240');
  const [scopeId, setScopeId] = useState('grey');

  // Solar state
  const [solarKw, setSolarKw] = useState(10);
  const [solarType, setSolarType] = useState('hybrid'); // 'ongrid' | 'hybrid'
  const [solarPay, setSolarPay] = useState('installment'); // 'cash' | 'installment'

  // Industrial state
  const [indScopeId, setIndScopeId] = useState('petrol-build');

  const plot = PLOT_OPTIONS.find((p) => p.id === plotId) || PLOT_OPTIONS[1];
  const buildScope = BUILD_SCOPES.find((s) => s.id === scopeId) || BUILD_SCOPES[0];
  const minBudget = plot.sqft * buildScope.minRate;
  const maxBudget = plot.sqft * buildScope.maxRate;

  const solarPkg = SOLAR_SIZES.find((s) => s.kw === solarKw) || SOLAR_SIZES[1];
  const indScope =
    INDUSTRIAL_SCOPES.find((s) => s.id === indScopeId) || INDUSTRIAL_SCOPES[0];

  const whatsappDigits = (settings?.whatsapp || settings?.phone || '+923362443915').replace(
    /[^0-9]/g,
    ''
  );

  const buildWhatsappHref = () => {
    let summary = '';
    if (tab === 'construction') {
      summary = `Assalam-o-Alaikum Tawakkal Engineering, I would like an itemized written BOQ & free site visit in ${area}, Karachi for a ${plot.label} (~${plot.sqft.toLocaleString()} sq ft) ${buildScope.en} project (Indicative range: ${formatMillions(minBudget)} – ${formatMillions(maxBudget)}).`;
    } else if (tab === 'solar') {
      summary = `Assalam-o-Alaikum Tawakkal Engineering, I would like a free roof survey & solar proposal in ${area}, Karachi for a ${solarPkg.kw}kW ${solarType === 'hybrid' ? 'Hybrid + Lithium Battery' : 'On-Grid Net Metering'} system (${solarPay === 'installment' ? 'Installment Plan' : 'Cash Purchase'}).`;
    } else {
      summary = `Assalam-o-Alaikum Tawakkal Engineering, I would like a technical site assessment & written BOQ in ${area}, Karachi for: ${indScope.en}.`;
    }
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <section className="border-y border-[#DFD5C9] bg-[#EDE5DC]/65 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#6E4F37]">
                <Calculator className="h-3.5 w-3.5 text-[#0167C1]" />
                {lang === 'ur' ? 'کراچی پراجیکٹ اور سولر ایسٹیمیٹر' : 'Karachi Scope & Budget Estimator'}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101E2B] sm:text-4xl">
                {lang === 'ur'
                  ? 'اپنے تعمیراتی، سولر یا پیٹرول پمپ منصوبے کا فوری تخمینہ جانیں'
                  : 'Plan Your Construction, Solar, or Technical Scope Instantly'}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-stone-600">
                {lang === 'ur'
                  ? 'کراچی کے موجودہ تعمیراتی اور سولر معیار کے مطابق فوری تخمینہ اور شامل انجینئرنگ تفصیلات دیکھیں، اور مفت سائٹ سروے کے بعد حتمی تحریری BOQ حاصل کریں۔'
                  : 'Select your Karachi area, plot or system capacity, and engineering scope to preview deliverables and indicative Karachi market budgets before booking your free site inspection.'}
              </p>
            </div>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-[#DFD5C9] bg-[#FBF8F4] shadow-sm">
            {/* Division Tabs */}
            <div className="grid border-b border-[#DFD5C9] bg-[#F6F1EB] sm:grid-cols-3">
              {[
                {
                  id: 'construction',
                  icon: Building2,
                  en: 'Building Construction',
                  ur: 'بلڈنگ کنسٹرکشن',
                },
                {
                  id: 'solar',
                  icon: Sun,
                  en: 'Solar Energy & Installments',
                  ur: 'سولر انرجی اور اقساط',
                },
                {
                  id: 'industrial',
                  icon: Fuel,
                  en: 'Petrol Pump & Electrical',
                  ur: 'پیٹرول پمپ اور الیکٹریکل',
                },
              ].map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex items-center justify-center gap-2.5 px-5 py-4 text-xs font-bold transition sm:text-sm ${
                      active
                        ? 'border-b-2 border-[#0167C1] bg-[#FBF8F4] text-[#0167C1]'
                        : 'text-stone-600 hover:bg-[#EDE5DC]/60 hover:text-[#101E2B]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{lang === 'ur' ? item.ur : item.en}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
              {/* Left Interactive Controls */}
              <div className="space-y-6 lg:col-span-7">
                {/* Area Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                    {lang === 'ur' ? '1. کراچی کا علاقہ منتخب کریں' : '1. Select Karachi Area / Corridor'}
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {KARACHI_AREAS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setArea(loc)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          area === loc
                            ? 'bg-[#091622] text-white'
                            : 'border border-[#DFD5C9] bg-white text-stone-700 hover:border-[#0167C1]'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>

                {tab === 'construction' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                        {lang === 'ur' ? '2. پلاٹ کا سائز' : '2. Select Plot Size (Karachi Standard)'}
                      </label>
                      <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {PLOT_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setPlotId(opt.id)}
                            className={`rounded-2xl border p-3.5 text-start transition ${
                              plotId === opt.id
                                ? 'border-[#0167C1] bg-[#EBF4FC] text-[#0167C1]'
                                : 'border-[#DFD5C9] bg-white text-[#101E2B] hover:border-[#0167C1]/50'
                            }`}
                          >
                            <div className="text-sm font-extrabold">{opt.label}</div>
                            <div className="mt-0.5 text-[11px] opacity-75">
                              ~{opt.sqft.toLocaleString()} sq ft
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                        {lang === 'ur' ? '3. تعمیراتی دائرہ کار' : '3. Select Construction Package'}
                      </label>
                      <div className="mt-2.5 grid gap-3 sm:grid-cols-3">
                        {BUILD_SCOPES.map((sc) => (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => setScopeId(sc.id)}
                            className={`rounded-2xl border p-4 text-start transition ${
                              scopeId === sc.id
                                ? 'border-[#0167C1] bg-[#0167C1] text-white shadow-sm'
                                : 'border-[#DFD5C9] bg-white text-[#101E2B] hover:border-[#0167C1]/50'
                            }`}
                          >
                            <div className="text-sm font-bold">
                              {lang === 'ur' ? sc.ur : sc.en}
                            </div>
                            <div
                              className={`mt-1 text-[11px] ${
                                scopeId === sc.id ? 'text-sky-100' : 'text-stone-500'
                              }`}
                            >
                              PKR {sc.minRate.toLocaleString()}–{sc.maxRate.toLocaleString()} / sq ft
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {tab === 'solar' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                        {lang === 'ur' ? '2. سولر سسٹم کی گنجائش' : '2. Select Solar System Capacity'}
                      </label>
                      <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {SOLAR_SIZES.map((s) => (
                          <button
                            key={s.kw}
                            type="button"
                            onClick={() => setSolarKw(s.kw)}
                            className={`rounded-2xl border p-3.5 text-start transition ${
                              solarKw === s.kw
                                ? 'border-[#0167C1] bg-[#EBF4FC] text-[#0167C1]'
                                : 'border-[#DFD5C9] bg-white text-[#101E2B] hover:border-[#0167C1]/50'
                            }`}
                          >
                            <div className="text-base font-extrabold">{s.kw} kW</div>
                            <div className="mt-0.5 text-[11px] opacity-75">
                              {s.monthlyUnits} units/mo
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                          {lang === 'ur' ? '3. سسٹم کی قسم' : '3. System Architecture'}
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2.5">
                          {[
                            { id: 'ongrid', label: 'On-Grid' },
                            { id: 'hybrid', label: 'Hybrid + Battery' },
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSolarType(opt.id)}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                                solarType === opt.id
                                  ? 'border-[#0167C1] bg-[#0167C1] text-white'
                                  : 'border-[#DFD5C9] bg-white text-[#101E2B]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                          {lang === 'ur' ? '4. ادائیگی کا طریقہ' : '4. Purchasing Option'}
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2.5">
                          {[
                            { id: 'cash', label: 'Cash Purchase' },
                            { id: 'installment', label: 'Installment Plan' },
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSolarPay(opt.id)}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                                solarPay === opt.id
                                  ? 'border-[#091622] bg-[#091622] text-white'
                                  : 'border-[#DFD5C9] bg-white text-[#101E2B]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {tab === 'industrial' && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#6E4F37]">
                      {lang === 'ur' ? '2. ٹیکنیکل یا کمرشل سروس منتخب کریں' : '2. Select Technical / Commercial Package'}
                    </label>
                    <div className="mt-2.5 space-y-3">
                      {INDUSTRIAL_SCOPES.map((sc) => (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => setIndScopeId(sc.id)}
                          className={`block w-full rounded-2xl border p-4 text-start transition ${
                            indScopeId === sc.id
                              ? 'border-[#0167C1] bg-[#EBF4FC] text-[#091622]'
                              : 'border-[#DFD5C9] bg-white text-[#101E2B] hover:border-[#0167C1]/50'
                          }`}
                        >
                          <div className="text-sm font-bold">
                            {lang === 'ur' ? sc.ur : sc.en}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Live Summary & BOQ CTA Panel */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#141210] p-7 text-white lg:col-span-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
                    {area} · Karachi
                  </span>

                  {tab === 'construction' && (
                    <>
                      <p className="mt-3 text-xs text-stone-300">
                        {lang === 'ur' ? 'متوقع تعمیراتی بجٹ (اشارہ)' : 'Indicative Karachi Construction Budget'}
                      </p>
                      <div className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                        {formatMillions(minBudget)} – {formatMillions(maxBudget)}
                      </div>
                      <p className="mt-1 text-xs text-sky-300">
                        {plot.label} (~{plot.sqft.toLocaleString()} sq ft) ·{' '}
                        {lang === 'ur' ? buildScope.ur : buildScope.en}
                      </p>
                    </>
                  )}

                  {tab === 'solar' && (
                    <>
                      <p className="mt-3 text-xs text-stone-300">
                        {solarPay === 'installment'
                          ? 'Structured Installment Option Available'
                          : 'Indicative Turnkey System Range'}
                      </p>
                      <div className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                        PKR {solarPkg.cashMin} – {solarPkg.cashMax}
                      </div>
                      <p className="mt-1 text-xs text-sky-300">
                        {solarPkg.kw} kW {solarType === 'hybrid' ? 'Hybrid + Lithium' : 'On-Grid'} · Est.{' '}
                        {solarPkg.monthlyUnits} units / month
                      </p>
                    </>
                  )}

                  {tab === 'industrial' && (
                    <>
                      <p className="mt-3 text-xs text-stone-300">
                        Custom Site-Verified BOQ
                      </p>
                      <div className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                        {lang === 'ur' ? indScope.ur : indScope.en}
                      </div>
                      <p className="mt-1 text-xs text-sky-300">
                        Fixed quotation issued after free technical site survey
                      </p>
                    </>
                  )}

                  {/* Included Engineering Checklist */}
                  <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs text-stone-200">
                    {(tab === 'construction'
                      ? buildScope.specs
                      : tab === 'industrial'
                        ? indScope.specs
                        : [
                            'Tier-1 monocrystalline / bifacial PV modules',
                            'Coastal-grade hot-dip galvanized elevated structure',
                            'Waterproofed chemical anchor roof grouting',
                            'Separate AC & DC copper earthing + surge arrestors',
                          ]
                    ).map((line, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-2.5 border-t border-white/15 pt-5">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold text-white transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>
                      {lang === 'ur'
                        ? 'واٹس ایپ پر باضابطہ BOQ حاصل کریں'
                        : 'Get Official Written BOQ on WhatsApp'}
                    </span>
                  </a>
                  <PillButton to="/contact" variant="glass" size="sm" className="w-full">
                    {lang === 'ur' ? 'مفت سائٹ معائنہ شیڈول کریں' : 'Schedule Free Site Survey'}
                  </PillButton>
                  <p className="text-center text-[10px] text-stone-400">
                    * Figures are indicative Karachi ranges; exact fixed pricing is confirmed after physical site inspection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
