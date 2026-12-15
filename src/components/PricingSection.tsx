import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PRICING_CONTENT } from '../content/siteContent';

type BillingCycle = 'mensual' | 'anual';

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>('mensual');

  return (
    <section
      id="planes"
      className="py-16 sm:py-24 border-b border-[#E3EAE5] bg-[#FAF8F4] scroll-mt-[84px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#059669]">
              {PRICING_CONTENT.kicker}
            </p>
            <h2 className="mt-2 text-2xl sm:text-[2.15rem] font-bold tracking-[-0.025em] leading-tight text-[#166534] [text-wrap:balance]">
              {PRICING_CONTENT.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#54625B]">
              {PRICING_CONTENT.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Frecuencia de facturación"
            className="inline-flex items-center p-1 bg-[#FFFDF9] border border-[#E3EAE5] rounded-xl self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={cycle === 'mensual'}
              onClick={() => setCycle('mensual')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                cycle === 'mensual'
                  ? 'bg-[#059669] text-white'
                  : 'text-[#2A332E] hover:text-[#166534]'
              }`}
            >
              Mensual
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={cycle === 'anual'}
              onClick={() => setCycle('anual')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                cycle === 'anual'
                  ? 'bg-[#166534] text-white'
                  : 'text-[#2A332E] hover:text-[#166534]'
              }`}
            >
              Anual · 2 meses bonificados
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_CONTENT.plans.map((plan) => {
            const isHighlighted = plan.variant === 'primary';
            const displayPrice = cycle === 'mensual' ? plan.monthlyPrice : plan.annualPrice;
            const isCustom = plan.variant === 'service';

            return (
              <article
                key={plan.id}
                className={`rounded-2xl p-7 flex flex-col h-full transition-colors ${
                  isHighlighted
                    ? 'bg-[#FFFDF9] border border-[#059669] shadow-[0_14px_36px_-18px_rgba(22,101,52,0.16)]'
                    : 'bg-[#FFFDF9] border border-[#E3EAE5]'
                }`}
              >
                <div className="flex flex-col flex-1">
                  {/* Top domain line without truncation */}
                  <div className="pb-4 border-b border-[#E3EAE5] flex flex-col gap-1">
                    <p className="text-xs font-mono font-medium text-[#059669] break-words">
                      {plan.profileLabel}
                    </p>
                    {plan.badgeText && (
                      <p className="text-xs font-semibold text-[#166534]">{plan.badgeText}</p>
                    )}
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#166534]">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54625B]">{plan.description}</p>

                  <div className="mt-6 pb-6 border-b border-[#E3EAE5]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-bold tracking-tight text-[#166534] font-mono tabular-nums">
                        {displayPrice}
                      </span>
                      {!isCustom && (
                        <span className="text-xs font-medium text-[#54625B]">ARS / mes</span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-[#54625B]">
                      {cycle === 'anual' ? plan.annualNote : plan.monthlyNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#2A332E]">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.variant === 'secondary' ? 'text-[#10B981]' : 'text-[#059669]'
                          }`}
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Aligned footer CTA */}
                <div className="mt-auto pt-8">
                  <div className="pt-6 border-t border-[#E3EAE5]">
                    <a
                      href={plan.ctaHref}
                      target={plan.isExternal ? '_blank' : undefined}
                      rel={plan.isExternal ? 'noopener noreferrer' : undefined}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
                        plan.variant === 'primary'
                          ? 'bg-[#059669] text-white hover:bg-[#047857]'
                          : plan.variant === 'secondary'
                            ? 'bg-[#10B981] text-[#052E16] hover:bg-[#059669] hover:text-white'
                            : 'bg-[#F2F7F4] border border-[#10B981] text-[#166534] hover:bg-[#059669] hover:border-[#059669] hover:text-white'
                      }`}
                    >
                      {plan.ctaLabel}
                      {plan.isExternal ? (
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-xs sm:text-[13px] text-[#54625B]">{PRICING_CONTENT.footnote}</p>
      </div>
    </section>
  );
}
