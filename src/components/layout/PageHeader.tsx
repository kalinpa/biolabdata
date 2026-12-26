import type { ReactNode } from 'react';

export default function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden hero-bg border-b border-neutral-200/70">
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="container-custom relative z-10 pt-14 pb-14 lg:pt-20 lg:pb-16">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-neutral-900 leading-[1.05] tracking-[-0.03em]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg sm:text-xl text-neutral-600 leading-relaxed max-w-2xl">{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
