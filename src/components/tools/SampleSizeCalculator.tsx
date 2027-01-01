'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy } from 'lucide-react';
import {
  correlation,
  pairedMeans,
  surveyProportion,
  twoMeans,
  twoProportions,
  withDropout,
} from '@/lib/stats/sample-size';
import { track } from '@/lib/consent';

type Tab = 'survey' | 'means' | 'props' | 'corr';
type Tails = 1 | 2;

const T = {
  bg: {
    tabs: { survey: 'Анкета', means: 'Две средни', props: 'Два дяла', corr: 'Корелация' },
    tabsLabel: 'Вид изчисление',
    tabHint: {
      survey: 'За анкети и описателни изследвания: колко респонденти са нужни, за да оцените дял (напр. % доволни) с дадена точност.',
      means: 'За сравнение на средни стойности с t-тест: две групи (напр. лечение и контрола) или едни и същи хора преди и след.',
      props: 'За сравнение на дялове между две групи (напр. % с усложнения при два метода на лечение).',
      corr: 'За проверка дали има връзка между две количествени променливи (корелация на Pearson).',
    },
    confidence: 'Ниво на доверие',
    margin: 'Допустима грешка (±%)',
    marginHint: 'Колко далеч от истинската стойност може да е резултатът. Най-често 5%.',
    expected: 'Очакван дял (%)',
    expectedHint: 'Ако не знаете, оставете 50%: това дава най-голямата (най-сигурната) извадка.',
    population: 'Размер на популацията (по желание)',
    populationHint: 'Напр. общ брой студенти във факултета. Оставете празно, ако е голяма или неизвестна.',
    design: 'Дизайн',
    independent: 'Две независими групи',
    paired: 'Свързани извадки (преди и след)',
    effectMode: 'Как задавате ефекта',
    modeD: 'Размер на ефекта d',
    modeRaw: 'Разлика и стандартно отклонение',
    d: 'Размер на ефекта d на Cohen',
    dz: 'Размер на ефекта dz',
    dHint: '0,2 = малък, 0,5 = среден, 0,8 = голям ефект.',
    diff: 'Очаквана разлика между средните',
    sd: 'Стандартно отклонение',
    sdHintInd: 'SD на показателя в групите (от литературата или пилотно изследване).',
    sdHintPaired: 'SD на разликите (след минус преди).',
    computedD: 'Това съответства на',
    ratio: 'Съотношение на групите (група 2 : група 1)',
    ratioHint: '1 = равни групи. Напр. 2 означава два пъти повече контроли.',
    p1: 'Очакван дял в група 1 (%)',
    p2: 'Очакван дял в група 2 (%)',
    continuity: 'Корекция за непрекъснатост (по-консервативно)',
    r: 'Очакван коефициент на корелация r',
    rHint: '0,1 = слаба, 0,3 = умерена, 0,5 = силна връзка.',
    alpha: 'Ниво на значимост α',
    power: 'Мощност (1 − β)',
    tails: 'Хипотеза',
    two: 'Двустранна',
    one: 'Едностранна',
    dropout: 'Очаквано отпадане / неотговорили (%)',
    dropoutHint: 'Добавя резерв, за да не останете под нужния брой.',
    result: 'Резултат',
    needed: 'Необходим брой',
    toRecruit: 'С резерв за отпадане',
    seeResult: 'Виж резултата',
    perGroup: 'на група',
    group1: 'група 1',
    group2: 'група 2',
    total: 'общо',
    respondents: 'респонденти',
    participants: 'участници',
    pairs: 'двойки (участници)',
    achieved: 'Постигната мощност',
    invalid: 'Проверете въведените стойности.',
    methods: 'Текст за раздел „Методи“',
    methodsHint: 'Редактирайте го спрямо вашето изследване и добавете източника за очаквания ефект.',
    copy: 'Копирай текста',
    copied: 'Копирано',
    ctaTitle: 'Не сте сигурни какъв ефект да заложите?',
    ctaText: 'Ще изчислим размера на извадката за вашия дизайн и ще ви дадем текст с обосновка за протокола или дисертацията. Първата консултация е безплатна.',
    cta: 'Изпратете запитване',
  },
  en: {
    tabs: { survey: 'Survey', means: 'Two means', props: 'Two proportions', corr: 'Correlation' },
    tabsLabel: 'Type of calculation',
    tabHint: {
      survey: 'For surveys and descriptive studies: how many respondents you need to estimate a proportion (e.g. % satisfied) with a given precision.',
      means: 'For comparing means with a t-test: two groups (e.g. treatment and control) or the same people before and after.',
      props: 'For comparing proportions between two groups (e.g. % with complications under two treatments).',
      corr: 'For testing whether two quantitative variables are related (Pearson correlation).',
    },
    confidence: 'Confidence level',
    margin: 'Margin of error (±%)',
    marginHint: 'How far the result may be from the true value. Usually 5%.',
    expected: 'Expected proportion (%)',
    expectedHint: 'If unsure, keep 50%: it gives the largest (safest) sample.',
    population: 'Population size (optional)',
    populationHint: 'E.g. total number of students in the faculty. Leave empty if large or unknown.',
    design: 'Design',
    independent: 'Two independent groups',
    paired: 'Paired samples (before and after)',
    effectMode: 'How you specify the effect',
    modeD: 'Effect size d',
    modeRaw: 'Difference and standard deviation',
    d: "Cohen's d effect size",
    dz: 'Effect size dz',
    dHint: '0.2 = small, 0.5 = medium, 0.8 = large effect.',
    diff: 'Expected difference between means',
    sd: 'Standard deviation',
    sdHintInd: 'SD of the outcome within groups (from literature or a pilot study).',
    sdHintPaired: 'SD of the differences (after minus before).',
    computedD: 'This corresponds to',
    ratio: 'Allocation ratio (group 2 : group 1)',
    ratioHint: '1 = equal groups. E.g. 2 means twice as many controls.',
    p1: 'Expected proportion in group 1 (%)',
    p2: 'Expected proportion in group 2 (%)',
    continuity: 'Continuity correction (more conservative)',
    r: 'Expected correlation coefficient r',
    rHint: '0.1 = weak, 0.3 = moderate, 0.5 = strong relationship.',
    alpha: 'Significance level α',
    power: 'Power (1 − β)',
    tails: 'Hypothesis',
    two: 'Two-sided',
    one: 'One-sided',
    dropout: 'Expected dropout / non-response (%)',
    dropoutHint: 'Adds a reserve so you do not end up below the required number.',
    result: 'Result',
    needed: 'Required',
    toRecruit: 'With dropout reserve',
    seeResult: 'See result',
    perGroup: 'per group',
    group1: 'group 1',
    group2: 'group 2',
    total: 'total',
    respondents: 'respondents',
    participants: 'participants',
    pairs: 'pairs (participants)',
    achieved: 'Achieved power',
    invalid: 'Please check the values you entered.',
    methods: 'Text for the Methods section',
    methodsHint: 'Adapt it to your study and cite the source of the expected effect.',
    copy: 'Copy text',
    copied: 'Copied',
    ctaTitle: 'Not sure which effect size to assume?',
    ctaText: 'We will calculate the sample size for your design and give you a justification for your protocol or dissertation. The first consultation is free.',
    cta: 'Send an enquiry',
  },
};

const num = (s: string) => {
  const v = parseFloat(s.replace(',', '.'));
  return Number.isFinite(v) ? v : NaN;
};

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-neutral-800">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[13px] leading-snug text-neutral-500">
          {hint}
        </p>
      )}
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-neutral-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20';

function NumInput({ id, value, onChange, hint }: { id: string; value: string; onChange: (v: string) => void; hint?: boolean }) {
  return (
    <input
      id={id}
      type="text"
      inputMode="decimal"
      autoComplete="off"
      value={value}
      aria-describedby={hint ? `${id}-hint` : undefined}
      onChange={(e) => onChange(e.target.value)}
      className={inputCls}
    />
  );
}

function Select<V extends string | number>({ id, value, onChange, options }: { id: string; value: V; onChange: (v: V) => void; options: { value: V; label: string }[] }) {
  return (
    <select
      id={id}
      value={String(value)}
      onChange={(e) => {
        const o = options.find((x) => String(x.value) === e.target.value);
        if (o) onChange(o.value);
      }}
      className={inputCls}
    >
      {options.map((o) => (
        <option key={String(o.value)} value={String(o.value)}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Segmented<V extends string | number>({ label, value, onChange, options }: { label: string; value: V; onChange: (v: V) => void; options: { value: V; label: string }[] }) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-neutral-800">{label}</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-xl bg-neutral-100 p-1">
        {options.map((o) => (
          <label
            key={String(o.value)}
            className={`cursor-pointer rounded-lg px-3 py-2 text-center text-sm font-medium transition ${
              value === o.value ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <input type="radio" className="sr-only" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function SampleSizeCalculator({ locale }: { locale: string }) {
  const L = locale === 'bg' ? T.bg : T.en;
  const isBg = locale === 'bg';
  const fmt = (v: number, digits = 2) =>
    v.toLocaleString(isBg ? 'bg-BG' : 'en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const int = (v: number) => v.toLocaleString(isBg ? 'bg-BG' : 'en-US');
  /** User-entered values: no trailing zeros (5 not 5,00). */
  const plain = (v: number) => v.toLocaleString(isBg ? 'bg-BG' : 'en-US', { maximumFractionDigits: 3 });

  const [tab, setTab] = useState<Tab>('means');
  // shared test settings
  const [alpha, setAlpha] = useState(0.05);
  const [power, setPower] = useState(0.8);
  const [tails, setTails] = useState<Tails>(2);
  const [dropout, setDropout] = useState('0');
  // survey
  const [conf, setConf] = useState(0.95);
  const [margin, setMargin] = useState('5');
  const [expected, setExpected] = useState('50');
  const [population, setPopulation] = useState('');
  // means
  const [design, setDesign] = useState<'ind' | 'paired'>('ind');
  const paired = design === 'paired';
  const [mode, setMode] = useState<'d' | 'raw'>('d');
  const [d, setD] = useState(isBg ? '0,5' : '0.5');
  const [diff, setDiff] = useState('5');
  const [sd, setSd] = useState('12');
  const [ratio, setRatio] = useState('1');
  // proportions
  const [p1, setP1] = useState('60');
  const [p2, setP2] = useState('40');
  const [cc, setCc] = useState(false);
  // correlation
  const [r, setR] = useState(isBg ? '0,3' : '0.3');

  const [copied, setCopied] = useState(false);
  const [resultVisible, setResultVisible] = useState(false);
  const resultRef = useRef<HTMLElement>(null);

  // Mobile: hide the floating result bar while the result card itself is on screen
  useEffect(() => {
    const el = resultRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setResultVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const used = useRef(new Set<Tab>());

  const drop = Math.min(Math.max(num(dropout) / 100, 0), 0.9) || 0;
  const alphaTxt = fmt(alpha);
  const powerTxt = `${Math.round(power * 100)}%`;
  const tailTxt = isBg ? (tails === 2 ? 'двустранен' : 'едностранен') : tails === 2 ? 'two-sided' : 'one-sided';

  const effectiveD = mode === 'd' ? num(d) : Math.abs(num(diff)) / num(sd);

  const result = useMemo(() => {
    if (tab === 'survey') {
      const N = population.trim() ? num(population) : undefined;
      const res = surveyProportion(num(margin) / 100, conf, num(expected) / 100, N && N > 0 ? N : undefined);
      if (!res) return null;
      const withD = withDropout(res.n, drop);
      const ci = `${Math.round(conf * 100)}%`;
      const text = isBg
        ? `Размерът на извадката е изчислен по формулата на Cochran за оценка на дял при ниво на доверие ${ci}, допустима грешка ±${plain(num(margin))}% и очакван дял ${plain(num(expected))}%${N ? `, с корекция за крайна популация от ${int(N)} души` : ''}. Необходими са ${int(res.n)} респонденти.${drop ? ` При очакван дял на неотговорилите ${plain(drop * 100)}% планираме да поканим ${int(withD)} души.` : ''}`
        : `The sample size was calculated with Cochran's formula for estimating a proportion at a ${ci} confidence level, a margin of error of ±${plain(num(margin))}% and an expected proportion of ${plain(num(expected))}%${N ? `, with a finite population correction for ${int(N)} people` : ''}. ${int(res.n)} respondents are required.${drop ? ` Allowing for ${plain(drop * 100)}% non-response, we plan to invite ${int(withD)} people.` : ''}`;
      return { main: res.n, unit: L.respondents, breakdown: null as string | null, withD, withDText: `${int(withD)} ${L.respondents}`, power: null as number | null, text };
    }
    if (tab === 'means') {
      const dd = effectiveD;
      const effTxt =
        mode === 'raw'
          ? isBg
            ? `очаквана разлика ${plain(Math.abs(num(diff)))} и стандартно отклонение ${plain(num(sd))} (${paired ? 'dz' : 'd'} = ${fmt(dd)})`
            : `an expected difference of ${plain(Math.abs(num(diff)))} and a standard deviation of ${plain(num(sd))} (${paired ? 'dz' : 'd'} = ${fmt(dd)})`
          : `${isBg ? 'размер на ефекта' : 'an effect size'} ${paired ? 'dz' : 'd'} = ${fmt(dd)}`;
      if (paired) {
        const res = pairedMeans(dd, alpha, power, tails);
        if (!res) return null;
        const withD = withDropout(res.n, drop);
        const text = isBg
          ? `Размерът на извадката е изчислен за ${tailTxt} t-тест за свързани извадки при ${effTxt}, ниво на значимост α = ${alphaTxt} и мощност ${powerTxt}. Необходими са ${int(res.n)} участници (двойки измервания).${drop ? ` При очаквано отпадане от ${plain(drop * 100)}% планираме да включим ${int(withD)} участници.` : ''}`
          : `The sample size was calculated for a ${tailTxt} paired-samples t-test with ${effTxt}, a significance level of α = ${alphaTxt} and ${powerTxt} power. ${int(res.n)} participants (pairs of measurements) are required.${drop ? ` Allowing for ${plain(drop * 100)}% dropout, we plan to enrol ${int(withD)} participants.` : ''}`;
        return { main: res.n, unit: L.pairs, breakdown: null, withD, withDText: `${int(withD)} ${L.participants}`, power: res.power, text };
      }
      const k = num(ratio);
      const res = twoMeans(dd, alpha, power, tails, k);
      if (!res) return null;
      const w1 = withDropout(res.n1, drop);
      const w2 = withDropout(res.n2, drop);
      const equal = res.n1 === res.n2;
      const breakdown = equal
        ? `${int(res.n1)} ${L.perGroup}`
        : `${int(res.n1)} (${L.group1}) + ${int(res.n2)} (${L.group2})`;
      const needTxt = isBg
        ? equal
          ? `${int(res.n1)} участници на група (общо ${int(res.total)})`
          : `${int(res.n1)} участници в група 1 и ${int(res.n2)} в група 2 (общо ${int(res.total)})`
        : equal
          ? `${int(res.n1)} participants per group (${int(res.total)} in total)`
          : `${int(res.n1)} participants in group 1 and ${int(res.n2)} in group 2 (${int(res.total)} in total)`;
      const dropTxt = isBg
        ? equal
          ? `${int(w1)} участници на група (общо ${int(w1 + w2)})`
          : `${int(w1)} и ${int(w2)} участници (общо ${int(w1 + w2)})`
        : equal
          ? `${int(w1)} participants per group (${int(w1 + w2)} in total)`
          : `${int(w1)} and ${int(w2)} participants (${int(w1 + w2)} in total)`;
      const text = isBg
        ? `Размерът на извадката е изчислен за ${tailTxt} t-тест за независими извадки при ${effTxt}, ниво на значимост α = ${alphaTxt} и мощност ${powerTxt}. Необходими са ${needTxt}.${drop ? ` При очаквано отпадане от ${plain(drop * 100)}% планираме да включим ${dropTxt}.` : ''}`
        : `The sample size was calculated for a ${tailTxt} independent-samples t-test with ${effTxt}, a significance level of α = ${alphaTxt} and ${powerTxt} power. ${needTxt.charAt(0).toUpperCase() + needTxt.slice(1)} are required.${drop ? ` Allowing for ${plain(drop * 100)}% dropout, we plan to enrol ${dropTxt}.` : ''}`;
      return {
        main: res.total,
        unit: `${L.participants} ${L.total}`,
        breakdown,
        withD: w1 + w2,
        withDText: equal ? `${int(w1)} ${L.perGroup} (${int(w1 + w2)} ${L.total})` : `${int(w1)} + ${int(w2)} (${int(w1 + w2)} ${L.total})`,
        power: res.power,
        text,
      };
    }
    if (tab === 'props') {
      const a1 = num(p1) / 100;
      const a2 = num(p2) / 100;
      const n = twoProportions(a1, a2, alpha, power, tails, cc);
      if (!n) return null;
      const w = withDropout(n, drop);
      const text = isBg
        ? `Размерът на извадката е изчислен за ${tailTxt} z-тест за разлика между два независими дяла (Fleiss${cc ? ', с корекция за непрекъснатост' : ''}) при очаквани дялове ${plain(a1 * 100)}% и ${plain(a2 * 100)}%, ниво на значимост α = ${alphaTxt} и мощност ${powerTxt}. Необходими са ${int(n)} участници на група (общо ${int(2 * n)}).${drop ? ` При очаквано отпадане от ${plain(drop * 100)}% планираме да включим ${int(w)} участници на група (общо ${int(2 * w)}).` : ''}`
        : `The sample size was calculated for a ${tailTxt} z-test for the difference between two independent proportions (Fleiss${cc ? ', with continuity correction' : ''}) with expected proportions of ${plain(a1 * 100)}% and ${plain(a2 * 100)}%, a significance level of α = ${alphaTxt} and ${powerTxt} power. ${int(n)} participants per group (${int(2 * n)} in total) are required.${drop ? ` Allowing for ${plain(drop * 100)}% dropout, we plan to enrol ${int(w)} participants per group (${int(2 * w)} in total).` : ''}`;
      return { main: 2 * n, unit: `${L.participants} ${L.total}`, breakdown: `${int(n)} ${L.perGroup}`, withD: 2 * w, withDText: `${int(w)} ${L.perGroup} (${int(2 * w)} ${L.total})`, power: null, text };
    }
    const rv = num(r);
    const n = correlation(rv, alpha, power, tails);
    if (!n) return null;
    const w = withDropout(n, drop);
    const text = isBg
      ? `Размерът на извадката е изчислен за ${tailTxt} тест дали коефициентът на корелация на Pearson се различава от нула (апроксимация на Fisher) при очакван коефициент r = ${fmt(Math.abs(rv))}, ниво на значимост α = ${alphaTxt} и мощност ${powerTxt}. Необходими са ${int(n)} участници.${drop ? ` При очаквано отпадане от ${plain(drop * 100)}% планираме да включим ${int(w)} участници.` : ''}`
      : `The sample size was calculated for a ${tailTxt} test of whether the Pearson correlation coefficient differs from zero (Fisher approximation) with an expected coefficient of r = ${fmt(Math.abs(rv))}, a significance level of α = ${alphaTxt} and ${powerTxt} power. ${int(n)} participants are required.${drop ? ` Allowing for ${plain(drop * 100)}% dropout, we plan to enrol ${int(w)} participants.` : ''}`;
    return { main: n, unit: L.participants, breakdown: null, withD: w, withDText: `${int(w)} ${L.participants}`, power: null, text };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, alpha, power, tails, drop, conf, margin, expected, population, design, mode, d, diff, sd, ratio, p1, p2, cc, r, locale]);

  const touch = () => {
    if (!used.current.has(tab)) {
      used.current.add(tab);
      track('calculator_use', { tool: 'sample_size', type: tab });
    }
  };

  const copy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      track('calculator_copy', { tool: 'sample_size', type: tab });
    } catch {
      /* clipboard blocked: the text stays selectable */
    }
  };

  const testSettings = (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="ss-alpha" label={L.alpha}>
          <Select id="ss-alpha" value={alpha} onChange={setAlpha} options={[0.05, 0.01, 0.1].map((v) => ({ value: v, label: fmt(v) }))} />
        </Field>
        <Field id="ss-power" label={L.power}>
          <Select id="ss-power" value={power} onChange={setPower} options={[0.8, 0.85, 0.9, 0.95].map((v) => ({ value: v, label: `${Math.round(v * 100)}%` }))} />
        </Field>
      </div>
      <Segmented label={L.tails} value={tails} onChange={setTails} options={[{ value: 2 as Tails, label: L.two }, { value: 1 as Tails, label: L.one }]} />
    </>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7 shadow-sm" onInput={touch} onChange={touch}>
        <div role="tablist" aria-label={L.tabsLabel} className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-xl bg-neutral-100 p-1">
          {(Object.keys(L.tabs) as Tab[]).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              id={`ss-tab-${k}`}
              aria-selected={tab === k}
              aria-controls="ss-panel"
              onClick={() => setTab(k)}
              className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                tab === k ? 'bg-white text-primary-700 shadow-sm' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {L.tabs[k]}
            </button>
          ))}
        </div>

        <div id="ss-panel" role="tabpanel" aria-labelledby={`ss-tab-${tab}`} className="mt-6 space-y-5">
          <p className="text-[15px] leading-relaxed text-neutral-600">{L.tabHint[tab]}</p>

          {tab === 'survey' && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="ss-conf" label={L.confidence}>
                  <Select id="ss-conf" value={conf} onChange={setConf} options={[0.9, 0.95, 0.99].map((v) => ({ value: v, label: `${Math.round(v * 100)}%` }))} />
                </Field>
                <Field id="ss-margin" label={L.margin} hint={L.marginHint}>
                  <NumInput id="ss-margin" value={margin} onChange={setMargin} hint />
                </Field>
                <Field id="ss-expected" label={L.expected} hint={L.expectedHint}>
                  <NumInput id="ss-expected" value={expected} onChange={setExpected} hint />
                </Field>
                <Field id="ss-pop" label={L.population} hint={L.populationHint}>
                  <NumInput id="ss-pop" value={population} onChange={setPopulation} hint />
                </Field>
              </div>
            </>
          )}

          {tab === 'means' && (
            <>
              <Segmented label={L.design} value={design} onChange={setDesign} options={[{ value: 'ind' as const, label: L.independent }, { value: 'paired' as const, label: L.paired }]} />
              <Segmented label={L.effectMode} value={mode} onChange={setMode} options={[{ value: 'd' as const, label: L.modeD }, { value: 'raw' as const, label: L.modeRaw }]} />
              {mode === 'd' ? (
                <Field id="ss-d" label={paired ? L.dz : L.d} hint={L.dHint}>
                  <NumInput id="ss-d" value={d} onChange={setD} hint />
                </Field>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="ss-diff" label={L.diff}>
                    <NumInput id="ss-diff" value={diff} onChange={setDiff} />
                  </Field>
                  <Field id="ss-sd" label={L.sd} hint={paired ? L.sdHintPaired : L.sdHintInd}>
                    <NumInput id="ss-sd" value={sd} onChange={setSd} hint />
                  </Field>
                  {Number.isFinite(effectiveD) && effectiveD > 0 && (
                    <p className="sm:col-span-2 -mt-2 text-sm text-neutral-600">
                      {L.computedD} <strong className="text-neutral-900">{paired ? 'dz' : 'd'} = {fmt(effectiveD)}</strong>
                    </p>
                  )}
                </div>
              )}
              {!paired && (
                <Field id="ss-ratio" label={L.ratio} hint={L.ratioHint}>
                  <NumInput id="ss-ratio" value={ratio} onChange={setRatio} hint />
                </Field>
              )}
              {testSettings}
            </>
          )}

          {tab === 'props' && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="ss-p1" label={L.p1}>
                  <NumInput id="ss-p1" value={p1} onChange={setP1} />
                </Field>
                <Field id="ss-p2" label={L.p2}>
                  <NumInput id="ss-p2" value={p2} onChange={setP2} />
                </Field>
              </div>
              <label className="flex items-center gap-3 text-sm text-neutral-800">
                <input type="checkbox" checked={cc} onChange={(e) => setCc(e.target.checked)} className="h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500" />
                {L.continuity}
              </label>
              {testSettings}
            </>
          )}

          {tab === 'corr' && (
            <>
              <Field id="ss-r" label={L.r} hint={L.rHint}>
                <NumInput id="ss-r" value={r} onChange={setR} hint />
              </Field>
              {testSettings}
            </>
          )}

          <Field id="ss-dropout" label={L.dropout} hint={L.dropoutHint}>
            <NumInput id="ss-dropout" value={dropout} onChange={setDropout} hint />
          </Field>
        </div>
      </div>

      {result && !resultVisible && (
        <a
          href="#ss-result"
          className="lg:hidden fixed inset-x-3 bottom-3 z-40 flex items-center justify-between gap-3 rounded-xl bg-primary-950 px-4 py-3 text-white shadow-lg"
        >
          <span className="text-sm">
            {L.needed}: <strong className="text-base tabular-nums">{int(result.main)}</strong> {result.unit}
          </span>
          <span className="whitespace-nowrap text-sm font-semibold text-accent-300">{L.seeResult} ↓</span>
        </a>
      )}

      <aside ref={resultRef} id="ss-result" aria-live="polite" className="scroll-mt-24 lg:sticky lg:top-28 rounded-2xl bg-primary-950 p-6 sm:p-7 text-white">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-white/60">{L.result}</h2>
        {result ? (
          <>
            <p className="mt-4 text-sm text-white/70">{L.needed}</p>
            <p className="mt-1 flex items-baseline gap-2">
              <span className="text-5xl font-semibold tracking-tight tabular-nums">{int(result.main)}</span>
              <span className="text-white/80">{result.unit}</span>
            </p>
            {result.breakdown && <p className="mt-1 text-white/80">{result.breakdown}</p>}
            {drop > 0 && (
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-sm text-white/70">
                  {L.toRecruit} ({plain(drop * 100)}%)
                </p>
                <p className="mt-1 text-xl font-semibold tabular-nums">{result.withDText}</p>
              </div>
            )}
            {result.power !== null && (
              <p className="mt-4 text-sm text-white/70">
                {L.achieved}: <span className="tabular-nums text-white">{fmt(result.power * 100, 1)}%</span>
              </p>
            )}
            <div className="mt-6 rounded-xl bg-white/5 p-4">
              <p className="text-sm font-semibold">{L.methods}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/85">{result.text}</p>
              <p className="mt-2 text-[12px] text-white/55">{L.methodsHint}</p>
              <button
                type="button"
                onClick={copy}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-primary-900 transition hover:bg-white/90"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? L.copied : L.copy}
              </button>
            </div>
          </>
        ) : (
          <p className="mt-4 text-white/80">{L.invalid}</p>
        )}
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="font-semibold">{L.ctaTitle}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/70">{L.ctaText}</p>
          <Link href={`/${locale}/contact`} className="mt-4 inline-flex rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-primary-950 transition hover:bg-accent-400">
            {L.cta}
          </Link>
        </div>
      </aside>
    </div>
  );
}
