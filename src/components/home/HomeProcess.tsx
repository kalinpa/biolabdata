import { getTranslations } from 'next-intl/server';
import { Upload, MessagesSquare, BarChart3, FileCheck2 } from 'lucide-react';

type Step = { title: string; desc: string };

const ICONS = [Upload, MessagesSquare, BarChart3, FileCheck2];

export default async function HomeProcess({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'process' });
  const h = await getTranslations({ locale, namespace: 'home' });
  const steps = Object.values(t.raw('steps') as Record<string, Step>);

  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-32 bg-[#08132d] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

      <div className="container-custom relative">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.025em] leading-[1.08]">{h('processTitle')}</h2>
          <p className="mt-4 text-lg text-white/65 leading-relaxed">{h('processSubtitle')}</p>
        </div>

        <div className="relative mt-14 lg:mt-20">
          {/* Connecting line on large screens (outside the <ol>: lists may only contain <li>) */}
          <div aria-hidden="true" className="absolute left-7 right-7 top-7 hidden h-px bg-gradient-to-r from-[#4d8dff]/60 via-[#2ee6d0]/60 to-[#4d8dff]/20 lg:block" />
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => {
            const Icon = ICONS[i] ?? Upload;
            return (
              <li key={step.title} className="relative">
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#0f2150] shadow-[0_0_0_6px_#08132d]">
                  <Icon className="h-6 w-6 text-[#2ee6d0]" />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-white/65 leading-relaxed">{step.desc}</p>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
