import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';

type PreviewTab = 'escuelas' | 'profesionales';

const SCHOOL_ROWS = [
  {
    obraSocial: 'OSDE 210',
    documento: 'Presupuesto listo · casillas completas',
    detalle: 'Primaria Especial · Datos y vencimientos al día',
    planilla: '10 meses',
    estado: 'Listo para imprimir',
  },
  {
    obraSocial: 'IOMA',
    documento: 'Presupuesto listo por obra social',
    detalle: 'Nivel Inicial · Sala de 5 · CUD vigente',
    planilla: '10 meses',
    estado: 'Impresión masiva',
  },
  {
    obraSocial: 'Swiss Medical',
    documento: 'Modelo propio de la escuela',
    detalle: 'Primaria Común · Integración · Feriados PBA',
    planilla: '10 meses',
    estado: 'Controlado',
  },
];

const PROFESSIONAL_ROWS = [
  {
    prestacion: 'Psicopedagogía · OSDE',
    detalle: 'Presupuesto listo por casillas',
    agenda: 'Lun y Mié · 8 sesiones/mes · Calendario GBA',
    planilla: '12 meses',
    estado: 'Listo para enviar',
  },
  {
    prestacion: 'Fonoaudiología · Galeno',
    detalle: 'Modelo propio ajustado',
    agenda: 'Mar y Jue · 8 sesiones/mes · Feriados Córdoba',
    planilla: '12 meses',
    estado: 'Impresión masiva',
  },
  {
    prestacion: 'Terapia Ocupacional · IOMA',
    detalle: 'Ficha y vencimientos al día',
    agenda: 'Vie · 4 sesiones/mes · Notas del período cargadas',
    planilla: '12 meses',
    estado: 'Borrador listo',
  },
];

export function HeroMockup() {
  const [tab, setTab] = useState<PreviewTab>('escuelas');

  return (
    <div
      className="bg-[#FFFDF9] border border-[#D4E6DC] rounded-2xl shadow-[0_14px_38px_-18px_rgba(22,101,52,0.12)] overflow-hidden flex flex-col justify-between"
      aria-label="Vista previa interactiva de Geooss para escuelas y profesionales"
    >
      {/* Top switcher */}
      <div className="px-5 py-4 bg-[#F2F7F4] border-b border-[#E3EAE5] flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#059669] tracking-tight">
            {tab === 'escuelas'
              ? 'Escuelas · Fichas y planillas a 10 meses'
              : 'Profesionales · Agenda y planillas a 12 meses'}
          </p>
          <p className="text-sm font-semibold text-[#166534]">
            {tab === 'escuelas' ? 'escuelas.geooss.com.ar' : 'profesionales.geooss.com.ar'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Cambiar vista de ejemplo"
          className="inline-flex items-center p-1 bg-[#FFFDF9] border border-[#E3EAE5] rounded-lg shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'escuelas'}
            onClick={() => setTab('escuelas')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
              tab === 'escuelas'
                ? 'bg-[#059669] text-white'
                : 'text-[#2A332E] hover:text-[#166534]'
            }`}
          >
            Escuelas
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'profesionales'}
            onClick={() => setTab('profesionales')}
            className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
              tab === 'profesionales'
                ? 'bg-[#166534] text-white'
                : 'text-[#2A332E] hover:text-[#166534]'
            }`}
          >
            Profesionales
          </button>
        </div>
      </div>

      {/* Panel body */}
      <div
        key={tab}
        className="animate-panel-enter p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5"
      >
        {tab === 'escuelas' && (
          <>
            <div className="grid grid-cols-3 gap-4 pb-5 border-b border-[#E3EAE5]">
              <div>
                <p className="text-xs text-[#54625B]">Fichas al día</p>
                <p className="mt-1 text-xl font-bold text-[#166534] font-mono tabular-nums">48</p>
              </div>
              <div className="border-l border-[#E3EAE5] pl-4">
                <p className="text-xs text-[#54625B]">Asistencia</p>
                <p className="mt-1 text-xl font-bold text-[#059669] font-mono tabular-nums">
                  10 meses
                </p>
              </div>
              <div className="border-l border-[#E3EAE5] pl-4">
                <p className="text-xs text-[#54625B]">Presupuestos</p>
                <p className="mt-1 text-xl font-bold text-[#166534] font-mono tabular-nums">
                  Listos
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-[#54625B] pb-2.5 border-b border-[#E3EAE5]">
                <span>Alumno · Ficha y presupuesto</span>
                <span>Planilla · Estado</span>
              </div>
              <ul className="divide-y divide-[#E3EAE5]">
                {SCHOOL_ROWS.map((row) => (
                  <li
                    key={row.obraSocial}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2A332E] truncate">
                        {row.obraSocial}
                        <span className="font-normal text-[#54625B]"> · {row.documento}</span>
                      </p>
                      <p className="text-xs text-[#54625B] mt-0.5 truncate">{row.detalle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-[#166534] font-mono tabular-nums">
                        {row.planilla}
                      </p>
                      <p className="text-xs text-[#059669] mt-0.5">{row.estado}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E3EAE5] flex items-center justify-between gap-3 text-xs text-[#54625B]">
              <span>Imprimís de a una o todas juntas · Feriados editables</span>
              <a
                href={SITE_LINKS.escuelas}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#059669] hover:text-[#047857] whitespace-nowrap shrink-0 transition-colors"
              >
                Ver Escuelas
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </>
        )}

        {tab === 'profesionales' && (
          <>
            <div className="grid grid-cols-3 gap-4 pb-5 border-b border-[#E3EAE5]">
              <div>
                <p className="text-xs text-[#54625B]">Pacientes</p>
                <p className="mt-1 text-xl font-bold text-[#166534] font-mono tabular-nums">18</p>
              </div>
              <div className="border-l border-[#E3EAE5] pl-4">
                <p className="text-xs text-[#54625B]">Asistencia</p>
                <p className="mt-1 text-xl font-bold text-[#059669] font-mono tabular-nums">
                  12 meses
                </p>
              </div>
              <div className="border-l border-[#E3EAE5] pl-4">
                <p className="text-xs text-[#54625B]">Presupuestos</p>
                <p className="mt-1 text-xl font-bold text-[#166534] font-mono tabular-nums">
                  Listos
                </p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-[#54625B] pb-2.5 border-b border-[#E3EAE5]">
                <span>Prestación · Agenda y ficha</span>
                <span>Planilla · Estado</span>
              </div>
              <ul className="divide-y divide-[#E3EAE5]">
                {PROFESSIONAL_ROWS.map((row) => (
                  <li
                    key={row.prestacion}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#2A332E] truncate">
                        {row.prestacion}
                        <span className="font-normal text-[#54625B]"> · {row.detalle}</span>
                      </p>
                      <p className="text-xs text-[#54625B] mt-0.5 truncate">{row.agenda}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-[#166534] font-mono tabular-nums">
                        {row.planilla}
                      </p>
                      <p className="text-xs text-[#059669] mt-0.5">{row.estado}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E3EAE5] flex items-center justify-between gap-3 text-xs text-[#54625B]">
              <span>Completás casillas o sumás tu modelo · Feriados editables</span>
              <a
                href={SITE_LINKS.profesionales}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#059669] hover:text-[#047857] whitespace-nowrap shrink-0 transition-colors"
              >
                Ver Profesionales
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
