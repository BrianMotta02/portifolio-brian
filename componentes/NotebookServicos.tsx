'use client'

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

function TelaAutomacao() {
  const prefereReduzirMovimento = useReducedMotion()
  return (
    <div className="flex items-center gap-4">
      {['Planilha', 'Robô', 'Sistema'].map((rotulo, indice) => (
        <div key={rotulo} className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xl">
              {['📄', '⚙️', '✅'][indice]}
            </div>
            <span className="text-xs text-gray-400">{rotulo}</span>
          </div>
          {indice < 2 && (
            <div className="relative h-px w-8 bg-white/15">
              {!prefereReduzirMovimento && (
                <motion.div
                  className="absolute -top-1 h-2 w-2 rounded-full bg-noCiano shadow-[0_0_8px_2px_rgba(34,211,238,0.7)]"
                  animate={{ left: ['0%', '90%'] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: indice * 0.5 }}
                />
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function TelaIntegracao() {
  const prefereReduzirMovimento = useReducedMotion()
  const nos = [
    { rotulo: 'ERP', x: 40, y: 30 },
    { rotulo: 'CRM', x: 200, y: 30 },
    { rotulo: 'Sistema', x: 120, y: 130 },
  ]
  return (
    <svg viewBox="0 0 240 170" className="h-40 w-60">
      <line x1={nos[0].x} y1={nos[0].y} x2={nos[2].x} y2={nos[2].y} stroke="#4F46E5" strokeWidth="2" strokeOpacity="0.5" />
      <line x1={nos[1].x} y1={nos[1].y} x2={nos[2].x} y2={nos[2].y} stroke="#4F46E5" strokeWidth="2" strokeOpacity="0.5" />
      {nos.map((no, indice) => (
        <g key={no.rotulo}>
          <motion.circle
            cx={no.x}
            cy={no.y}
            r="8"
            fill={indice === 2 ? '#ffffff' : '#22d3ee'}
            animate={prefereReduzirMovimento ? undefined : { r: [8, 10, 8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: indice * 0.3 }}
          />
          <text x={no.x} y={no.y + 24} textAnchor="middle" fontSize="12" fill="#9ca3af">
            {no.rotulo}
          </text>
        </g>
      ))}
    </svg>
  )
}

function TelaAgenteIA() {
  const prefereReduzirMovimento = useReducedMotion()
  return (
    <div className="w-56 rounded-xl border border-white/10 bg-white/5 p-4">
      <p className="mb-3 text-xs text-gray-400">📄 nota-fiscal.pdf recebida</p>
      <div className="flex items-center gap-2 rounded-lg bg-destaque/20 px-3 py-2">
        <span className="text-sm text-white">Extraindo dados</span>
        <span className="flex gap-1">
          {[0, 1, 2].map((indice) => (
            <motion.span
              key={indice}
              className="h-1.5 w-1.5 rounded-full bg-noCiano"
              animate={prefereReduzirMovimento ? undefined : { opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: indice * 0.2 }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}

function TelaDashboard() {
  const prefereReduzirMovimento = useReducedMotion()
  const barras = [40, 70, 55, 85]
  return (
    <div className="flex h-32 w-56 items-end gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
      {barras.map((altura, indice) => (
        <motion.div
          key={indice}
          className="flex-1 rounded-t-sm bg-gradient-to-t from-destaque to-noCiano"
          style={{ height: `${altura}%` }}
          animate={prefereReduzirMovimento ? undefined : { height: [`${altura}%`, `${altura - 15}%`, `${altura}%`] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: indice * 0.2 }}
        />
      ))}
    </div>
  )
}

const telasPorServico: Record<string, React.ReactNode> = {
  automacao: <TelaAutomacao />,
  integracao: <TelaIntegracao />,
  'agentes-ia': <TelaAgenteIA />,
  'crm-erp': <TelaDashboard />,
}

interface NotebookServicosProps {
  servicoAtivoId: string
  compacto?: boolean
}

export function NotebookServicos({ servicoAtivoId, compacto = false }: NotebookServicosProps) {
  if (compacto) {
    return (
      <div
        data-testid="notebook-servicos-compacto"
        className="relative h-36 w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#12121c] to-[#0b0b14] shadow-lg shadow-black/40"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={servicoAtivoId}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex scale-75 items-center justify-center p-2"
          >
            {telasPorServico[servicoAtivoId] ?? telasPorServico.automacao}
          </motion.div>
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div data-testid="notebook-servicos" className="flex flex-col items-center">
      <div className="relative w-[22rem] rounded-t-2xl border-[6px] border-b-0 border-[#2a2a38] bg-[#0b0b14]">
        <span className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#3a3a4a]" />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-gradient-to-br from-[#12121c] to-[#0b0b14]">
          <AnimatePresence mode="wait">
            <motion.div
              key={servicoAtivoId}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex items-center justify-center p-4"
            >
              {telasPorServico[servicoAtivoId] ?? telasPorServico.automacao}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="h-2 w-[17rem] bg-[#1c1c2a]" />
      <div className="h-3 w-[24rem] rounded-b-2xl bg-gradient-to-b from-[#232338] to-[#15151f]" />
    </div>
  )
}
