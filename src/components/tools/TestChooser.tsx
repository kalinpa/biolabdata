'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Check, Copy, RotateCcw } from 'lucide-react';
import { QUESTIONS, RESULTS, START, type Result } from '@/lib/tools/test-chooser';
import { track } from '@/lib/consent';

type Step = { qid: string; choice: number };

const T = {
  bg: {
    step: 'Въпрос',
    back: 'Назад',
    restart: 'Започни отначало',
    yourAnswers: 'Вашите отговори',
    recommended: 'Препоръчан тест',
    assumptions: 'Условия',
    effect: 'Размер на ефекта',
    spss: 'В SPSS',
    r: 'В R',
    report: 'Как да го докладвате',
    copy: 'Копирай',
    copied: 'Копирано',
    alt: 'Алтернатива',
    altUse: 'Използвайте',
    altShow: 'Виж',
    unsureTitle: 'Не сте сигурни за нормалността?',
    unsure:
      'Разгледайте хистограма и Q-Q графика за всяка група. При над ~30 наблюдения на група параметричният тест е устойчив на умерени отклонения. Ако разпределението е силно изкривено или има екстремни стойности, използвайте алтернативата.',
    read: 'Прочетете още',
    sampleSize: 'Колко участници ви трябват?',
    sampleSizeLink: 'Калкулатор за размер на извадката',
    help: 'Искате да направим анализа вместо вас?',
    helpText: 'Ще изберем и приложим правилните тестове, ще проверим допусканията и ще ви дадем таблици и текст за „Резултати“. Първата консултация е безплатна.',
    cta: 'Изпратете запитване',
    service: 'Услуга',
  },
  en: {
    step: 'Question',
    back: 'Back',
    restart: 'Start again',
    yourAnswers: 'Your answers',
    recommended: 'Recommended test',
    assumptions: 'Assumptions',
    effect: 'Effect size',
    spss: 'In SPSS',
    r: 'In R',
    report: 'How to report it',
    copy: 'Copy',
    copied: 'Copied',
    alt: 'Alternative',
    altUse: 'Use',
    altShow: 'See',
    unsureTitle: 'Not sure about normality?',
    unsure:
      'Look at a histogram and a Q-Q plot for each group. With more than ~30 observations per group the parametric test is robust to moderate departures. If the distribution is strongly skewed or has extreme values, use the alternative.',
    read: 'Further reading',
    sampleSize: 'How many participants do you need?',
    sampleSizeLink: 'Sample size calculator',
    help: 'Want us to run the analysis for you?',
    helpText: 'We will choose and run the right tests, check the assumptions and give you tables and text for the Results section. The first consultation is free.',
    cta: 'Send an enquiry',
    service: 'Service',
  },
};

export default function TestChooser({
  locale,
  blogTitles,
  serviceNames,
}: {
  locale: string;
  blogTitles: Record<string, string>;
  serviceNames: Record<string, string>;
}) {
  const lang = locale === 'bg' ? 'bg' : 'en';
  const L = T[lang];
  const [path, setPath] = useState<Step[]>([]);
  const [resultId, setResultId] = useState<string | null>(null);
  const [unsure, setUnsure] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement>(null);

  // Deep links: /tools/statistical-test#mann_whitney opens that result
  useEffect(() => {
    const open = (scroll: boolean) => {
      const id = window.location.hash.slice(1);
      if (!id || !RESULTS[id]) return;
      setPath([]);
      setResultId(id);
      setUnsure(false);
      if (scroll) topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    open(false);
    const onHash = () => open(true);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const currentQid = path.length ? nextOf(path[path.length - 1]) : START;
  const question = !resultId && currentQid && QUESTIONS[currentQid] ? QUESTIONS[currentQid] : null;
  const result: Result | null = resultId ? RESULTS[resultId] : null;

  function nextOf(s: Step) {
    const n = QUESTIONS[s.qid].options[s.choice].next;
    return n.startsWith('L:') ? null : n;
  }

  const scrollTop = () => {
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const choose = (qid: string, i: number) => {
    const next = QUESTIONS[qid].options[i].next;
    const newPath = [...path, { qid, choice: i }];
    setPath(newPath);
    if (next.startsWith('L:')) {
      const id = next.slice(2).replace('?', '');
      setResultId(id);
      setUnsure(next.endsWith('?'));
      history.replaceState(null, '', `#${id}`);
      track('test_chooser_result', { result: id });
    }
    scrollTop();
  };

  const goTo = (len: number) => {
    setPath(path.slice(0, len));
    setResultId(null);
    setUnsure(false);
    history.replaceState(null, '', window.location.pathname);
    scrollTop();
  };

  const showAlt = (id: string) => {
    setResultId(id);
    setUnsure(false);
    history.replaceState(null, '', `#${id}`);
    track('test_chooser_result', { result: id, via: 'alternative' });
    scrollTop();
  };

  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  const answers = path.map((s) => ({
    q: QUESTIONS[s.qid].q[lang],
    a: QUESTIONS[s.qid].options[s.choice].label[lang],
  }));

  return (
    <div ref={topRef} className="scroll-mt-28 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <div className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-8 shadow-sm">
        {question && (
          <section aria-labelledby="tc-q">
            <p className="text-sm font-semibold text-primary-600">
              {L.step} {path.length + 1}
            </p>
            <h2 id="tc-q" className="mt-2 text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-neutral-900">
              {question.q[lang]}
            </h2>
            {question.hint && <p className="mt-2 text-neutral-600">{question.hint[lang]}</p>}
            <ul key={question.id} className="mt-6 grid gap-3 sm:grid-cols-2">
              {question.options.map((o, i) => (
                <li key={o.label[lang]}>
                  <button
                    type="button"
                    onClick={() => choose(question.id, i)}
                    className="group flex h-full w-full flex-col items-start rounded-xl border border-neutral-200 bg-white p-4 text-left transition hover:border-primary-400 hover:bg-primary-50/50 focus-visible:border-primary-500"
                  >
                    <span className="font-semibold text-neutral-900 group-hover:text-primary-700">{o.label[lang]}</span>
                    {o.hint && <span className="mt-1 text-sm leading-snug text-neutral-600">{o.hint[lang]}</span>}
                  </button>
                </li>
              ))}
            </ul>
            {path.length > 0 && (
              <button type="button" onClick={() => goTo(path.length - 1)} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900">
                <ArrowLeft className="h-4 w-4" />
                {L.back}
              </button>
            )}
          </section>
        )}

        {result && (
          <section aria-labelledby="tc-result" aria-live="polite">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-700">{L.recommended}</p>
            <h2 id="tc-result" className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
              {result.name[lang]}
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-neutral-700">{result.when[lang]}</p>

            {unsure && result.alt && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-[15px] text-amber-950">
                <p className="font-semibold">{L.unsureTitle}</p>
                <p className="mt-1 leading-relaxed">{L.unsure}</p>
              </div>
            )}

            <dl className="mt-6 grid gap-5">
              <div>
                <dt className="text-sm font-semibold text-neutral-900">{L.assumptions}</dt>
                <dd className="mt-2">
                  <ul className="space-y-1.5 text-[15px] text-neutral-700">
                    {result.assumptions.map((a) => (
                      <li key={a[lang]} className="flex gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-600" />
                        <span>{a[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-neutral-900">{L.effect}</dt>
                <dd className="mt-1 text-[15px] text-neutral-700">{result.effect[lang]}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-neutral-900">{L.spss}</dt>
                <dd className="mt-1 text-[15px] text-neutral-700">{result.spss[lang]}</dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-neutral-900">{L.r}</dt>
                <dd className="mt-2">
                  <pre className="overflow-x-auto rounded-lg bg-neutral-900 px-4 py-3 font-mono text-[13px] leading-relaxed text-neutral-100">
                    <code>{result.r}</code>
                  </pre>
                </dd>
              </div>
              <div>
                <dt className="text-sm font-semibold text-neutral-900">{L.report}</dt>
                <dd className="mt-2 rounded-lg border border-neutral-200 bg-neutral-50 p-4">
                  <p className="text-[15px] leading-relaxed text-neutral-800">{result.report[lang]}</p>
                  <button
                    type="button"
                    onClick={() => copy('report', result.report[lang])}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-800"
                  >
                    {copied === 'report' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied === 'report' ? L.copied : L.copy}
                  </button>
                </dd>
              </div>
            </dl>

            {result.alt && RESULTS[result.alt.id] && (
              <div className="mt-6 rounded-xl border border-primary-100 bg-primary-50/60 p-4">
                <p className="text-sm font-semibold text-primary-900">{L.alt}</p>
                <p className="mt-1 text-[15px] text-neutral-800">
                  {L.altUse} <strong>{RESULTS[result.alt.id].name[lang]}</strong>, {result.alt.why[lang]}.
                </p>
                <button type="button" onClick={() => showAlt(result.alt!.id)} className="mt-2 text-sm font-semibold text-primary-700 underline underline-offset-2 hover:text-primary-800">
                  {L.altShow}: {RESULTS[result.alt.id].name[lang]}
                </button>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              {path.length > 0 && (
                <button type="button" onClick={() => goTo(path.length - 1)} className="btn-secondary inline-flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  {L.back}
                </button>
              )}
              <button type="button" onClick={() => goTo(0)} className="btn-secondary inline-flex items-center gap-2">
                <RotateCcw className="h-4 w-4" />
                {L.restart}
              </button>
            </div>
          </section>
        )}
      </div>

      <aside className="space-y-5 lg:sticky lg:top-28">
        {answers.length > 0 && (
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <p className="text-sm font-semibold text-neutral-900">{L.yourAnswers}</p>
            <ol className="mt-3 space-y-2.5">
              {answers.map((x, i) => (
                <li key={i}>
                  <button type="button" onClick={() => goTo(i)} className="block w-full text-left">
                    <span className="block text-[13px] text-neutral-500">{x.q}</span>
                    <span className="block text-sm font-medium text-neutral-900 hover:text-primary-700">{x.a}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        )}

        {result && (
          <div className="rounded-2xl border border-neutral-200 bg-white p-5">
            <p className="text-sm font-semibold text-neutral-900">{L.read}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {result.blog
                .filter((s) => blogTitles[s])
                .map((s) => (
                  <li key={s}>
                    <Link href={`/${locale}/blog/${s}`} className="text-primary-700 underline-offset-2 hover:underline">
                      {blogTitles[s]}
                    </Link>
                  </li>
                ))}
              {serviceNames[result.service] && (
                <li>
                  <Link href={`/${locale}/services/${result.service}`} className="text-primary-700 underline-offset-2 hover:underline">
                    {L.service}: {serviceNames[result.service]}
                  </Link>
                </li>
              )}
            </ul>
            {result.sampleSize && (
              <div className="mt-4 border-t border-neutral-200 pt-4">
                <p className="text-sm text-neutral-600">{L.sampleSize}</p>
                <Link href={`/${locale}/tools/sample-size`} className="mt-1 inline-block text-sm font-semibold text-primary-700 hover:text-primary-800">
                  {L.sampleSizeLink} →
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="rounded-2xl bg-primary-950 p-6 text-white">
          <p className="font-semibold">{L.help}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/75">{L.helpText}</p>
          <Link href={`/${locale}/contact`} className="mt-4 inline-flex rounded-xl bg-accent-500 px-4 py-2.5 text-sm font-semibold text-primary-950 transition hover:bg-accent-400">
            {L.cta}
          </Link>
        </div>
      </aside>
    </div>
  );
}
