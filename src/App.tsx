import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react';
import { GeoossLogo } from './components/GeoossLogo';
import { HeroMockup } from './components/HeroMockup';
import { PricingSection } from './components/PricingSection';
import { FaqAccordion } from './components/FaqAccordion';
import {
  CLOSING_CTA,
  FOOTER_CONTENT,
  HERO_CONTENT,
  PROFILES_CONTENT,
  SHARED_FEATURES,
  SITE_LINKS,
} from './content/siteContent';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#2A332E] flex flex-col">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-4 focus:py-2 focus:bg-[#166534] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Ir al contenido principal
      </a>

      {/* 1. Navbar superior con fondo sólido y z-index alto */}
      <header className="sticky top-0 z-[100] bg-[#FFFDF9] border-b border-[#E3EAE5] shadow-[0_1px_0_0_rgba(22,101,52,0.03)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="#"
            aria-label="Geooss inicio"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#059669] rounded-md"
          >
            <GeoossLogo />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2A332E]"
          >
            <a
              href="#funcionalidades"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#166534] border-b-2 border-transparent hover:border-[#10B981] transition-colors duration-150"
            >
              Funcionalidades
            </a>
            <a
              href="#perfiles"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#166534] border-b-2 border-transparent hover:border-[#10B981] transition-colors duration-150"
            >
              Perfiles
            </a>
            <a
              href="#planes"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#166534] border-b-2 border-transparent hover:border-[#10B981] transition-colors duration-150"
            >
              Planes
            </a>
            <a
              href="#preguntas"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#166534] border-b-2 border-transparent hover:border-[#10B981] transition-colors duration-150"
            >
              Preguntas
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href={SITE_LINKS.profesionales}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-semibold text-[#166534] bg-[#F2F7F4] border border-[#10B981] rounded-lg hover:bg-[#059669] hover:border-[#059669] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              Acceso Profesionales
            </a>
            <a
              href={SITE_LINKS.escuelas}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
            >
              Acceso Escuelas
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E3EAE5] text-[#166534] hover:bg-[#F2F7F4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden bg-[#FFFDF9] border-b border-[#E3EAE5] px-5 pt-3 pb-5 space-y-4"
          >
            <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-[#E3EAE5]">
              <a
                href="#funcionalidades"
                onClick={closeMenu}
                className="py-3 text-sm font-medium text-[#2A332E] hover:text-[#166534]"
              >
                Funcionalidades
              </a>
              <a
                href="#perfiles"
                onClick={closeMenu}
                className="py-3 text-sm font-medium text-[#2A332E] hover:text-[#166534]"
              >
                Perfiles
              </a>
              <a
                href="#planes"
                onClick={closeMenu}
                className="py-3 text-sm font-medium text-[#2A332E] hover:text-[#166534]"
              >
                Planes
              </a>
              <a
                href="#preguntas"
                onClick={closeMenu}
                className="py-3 text-sm font-medium text-[#2A332E] hover:text-[#166534]"
              >
                Preguntas
              </a>
            </nav>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <a
                href={SITE_LINKS.escuelas}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#059669] rounded-lg hover:bg-[#047857] transition-colors whitespace-nowrap"
              >
                Acceso Escuelas
              </a>
              <a
                href={SITE_LINKS.profesionales}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="flex items-center justify-center px-4 py-3 text-sm font-semibold text-[#166534] bg-[#F2F7F4] border border-[#10B981] rounded-lg hover:bg-[#059669] hover:border-[#059669] hover:text-white transition-colors whitespace-nowrap"
              >
                Acceso Profesionales
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="contenido-principal" className="flex-1">
        {/* 2. Hero principal */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[#E3EAE5] bg-gradient-to-b from-[#FFFDF9] via-[#FAF8F4] to-[#FAF8F4]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold text-[#059669] tracking-tight">
                  {HERO_CONTENT.kicker}
                </p>

                <h1 className="mt-3 text-[clamp(2.1rem,3.6vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#166534] [text-wrap:balance]">
                  {HERO_CONTENT.title}
                </h1>

                <p className="mt-5 text-base sm:text-[17px] leading-[1.68] text-[#2A332E] max-w-[56ch]">
                  {HERO_CONTENT.subtitle}
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <a
                    href={SITE_LINKS.escuelas}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#059669] rounded-xl hover:bg-[#047857] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    {HERO_CONTENT.ctaEscuelas}
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_LINKS.profesionales}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-[#166534] bg-[#F2F7F4] border border-[#10B981] rounded-xl hover:bg-[#059669] hover:border-[#059669] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                  >
                    {HERO_CONTENT.ctaProfesionales}
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E3EAE5] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-[13px] text-[#54625B]">
                  {HERO_CONTENT.highlights.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-3">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-[#10B981]">
                          ·
                        </span>
                      )}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <HeroMockup />
              </div>
            </div>
          </div>
        </section>

        {/* 3. Funcionalidades / Beneficios compartidos */}
        <section
          id="funcionalidades"
          className="py-16 sm:py-24 border-b border-[#E3EAE5] bg-[#FAF8F4] scroll-mt-[84px]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4">
                <p className="text-xs sm:text-sm font-semibold text-[#059669]">
                  {SHARED_FEATURES.kicker}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] leading-tight text-[#166534] [text-wrap:balance]">
                  {SHARED_FEATURES.title}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#54625B]">
                  {SHARED_FEATURES.description}
                </p>
              </div>

              <div className="lg:col-span-8 bg-[#FFFDF9] border border-[#E3EAE5] rounded-2xl grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-[#E3EAE5] overflow-hidden">
                {SHARED_FEATURES.items.map((benefit, index) => (
                  <div
                    key={benefit.number}
                    className={`p-6 sm:p-7 ${
                      index >= 2 ? 'sm:border-t sm:border-[#E3EAE5]' : ''
                    } ${index % 2 === 1 ? 'sm:border-l sm:border-[#E3EAE5]' : ''}`}
                  >
                    <span className="text-xs font-mono font-medium text-[#10B981] tabular-nums">
                      {benefit.number}
                    </span>
                    <h3 className="mt-2.5 text-base sm:text-[17px] font-bold text-[#166534] leading-snug">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#2A332E]">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Comparativa / Dos caminos */}
        <section
          id="perfiles"
          className="py-16 sm:py-24 border-b border-[#E3EAE5] bg-[#FFFDF9] scroll-mt-[84px]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#059669]">
                {PROFILES_CONTENT.kicker}
              </p>
              <h2 className="mt-2 text-2xl sm:text-[2.15rem] font-bold tracking-[-0.025em] leading-tight text-[#166534] [text-wrap:balance]">
                {PROFILES_CONTENT.title}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-[#54625B]">
                {PROFILES_CONTENT.description}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Tarjeta Escuelas */}
              <article className="bg-[#F2F7F4] border border-[#D4E6DC] rounded-2xl p-7 sm:p-8 flex flex-col">
                <div className="flex flex-col flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-[#D4E6DC]">
                    <div>
                      <p className="text-xs font-mono font-medium text-[#059669]">
                        {PROFILES_CONTENT.escuelas.domain}
                      </p>
                      <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#166534]">
                        {PROFILES_CONTENT.escuelas.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#166534] whitespace-nowrap shrink-0">
                      {PROFILES_CONTENT.escuelas.tag}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-[#2A332E]">
                    {PROFILES_CONTENT.escuelas.lead}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {PROFILES_CONTENT.escuelas.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[15px] text-[#2A332E]">
                        <Check
                          className="w-4 h-4 text-[#059669] shrink-0 mt-1"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <div className="pt-6 border-t border-[#D4E6DC]">
                    <a
                      href={SITE_LINKS.escuelas}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-white bg-[#059669] rounded-xl hover:bg-[#047857] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                    >
                      {PROFILES_CONTENT.escuelas.cta}
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>

              {/* Tarjeta Profesionales */}
              <article className="bg-[#FAF8F4] border border-[#E3EAE5] rounded-2xl p-7 sm:p-8 flex flex-col">
                <div className="flex flex-col flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-5 border-b border-[#E3EAE5]">
                    <div>
                      <p className="text-xs font-mono font-medium text-[#059669]">
                        {PROFILES_CONTENT.profesionales.domain}
                      </p>
                      <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-[#166534]">
                        {PROFILES_CONTENT.profesionales.title}
                      </h3>
                    </div>
                    <span className="text-xs font-semibold text-[#166534] whitespace-nowrap shrink-0">
                      {PROFILES_CONTENT.profesionales.tag}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-[#2A332E]">
                    {PROFILES_CONTENT.profesionales.lead}
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {PROFILES_CONTENT.profesionales.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-[15px] text-[#2A332E]">
                        <Check
                          className="w-4 h-4 text-[#10B981] shrink-0 mt-1"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <div className="pt-6 border-t border-[#E3EAE5]">
                    <a
                      href={SITE_LINKS.profesionales}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-[15px] font-semibold text-[#052E16] bg-[#10B981] rounded-xl hover:bg-[#059669] hover:text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                    >
                      {PROFILES_CONTENT.profesionales.cta}
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 5. Suscripciones y servicio de facturación/gestión */}
        <PricingSection />

        {/* 6. Preguntas frecuentes */}
        <section
          id="preguntas"
          className="py-16 sm:py-24 border-b border-[#E3EAE5] bg-[#FFFDF9] scroll-mt-[84px]"
        >
          <div className="max-w-[920px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#059669]">Preguntas frecuentes</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#166534] [text-wrap:balance]">
                Dudas que siempre aparecen antes de arrancar
              </h2>
            </div>

            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* Bloque de acceso directo */}
        <section className="py-14 sm:py-20 bg-[#FAF8F4]">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="bg-[#F2F7F4] border border-[#D4E6DC] rounded-2xl p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-xl">
                <p className="text-xs sm:text-sm font-semibold text-[#059669]">
                  {CLOSING_CTA.kicker}
                </p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#166534] [text-wrap:balance]">
                  {CLOSING_CTA.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#2A332E]">
                  {CLOSING_CTA.description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <a
                  href={SITE_LINKS.escuelas}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#059669] rounded-xl hover:bg-[#047857] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  {HERO_CONTENT.ctaEscuelas}
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={SITE_LINKS.profesionales}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#166534] bg-[#FFFDF9] border border-[#10B981] rounded-xl hover:bg-[#059669] hover:border-[#059669] hover:text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  {HERO_CONTENT.ctaProfesionales}
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-[#FFFDF9] border-t border-[#E3EAE5]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E3EAE5]">
            <div className="md:col-span-5">
              <GeoossLogo />
              <p className="mt-3 text-sm leading-relaxed text-[#54625B] max-w-sm">
                {FOOTER_CONTENT.description}
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#166534] tracking-wide">
                Accesos por perfil
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_LINKS.escuelas}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#2A332E] hover:text-[#059669] transition-colors"
                  >
                    escuelas.geooss.com.ar
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_LINKS.profesionales}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#2A332E] hover:text-[#059669] transition-colors"
                  >
                    profesionales.geooss.com.ar
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-[#166534] tracking-wide">
                Contacto y soporte
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#54625B]">
                {FOOTER_CONTENT.supportLead}{' '}
                <a
                  href={`mailto:${SITE_LINKS.soporteEmail}`}
                  className="font-semibold text-[#059669] hover:text-[#047857] underline underline-offset-2"
                >
                  {SITE_LINKS.soporteEmail}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#54625B]">
            <p>{FOOTER_CONTENT.copyright}</p>
            <div className="flex items-center gap-5">
              <a href="#funcionalidades" className="hover:text-[#166534] transition-colors">
                Funcionalidades
              </a>
              <a href="#perfiles" className="hover:text-[#166534] transition-colors">
                Perfiles
              </a>
              <a href="#planes" className="hover:text-[#166534] transition-colors">
                Planes
              </a>
              <a href="#preguntas" className="hover:text-[#166534] transition-colors">
                Preguntas
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
