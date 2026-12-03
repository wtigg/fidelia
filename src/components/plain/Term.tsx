import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { GLOSSARY, type GlossaryKey } from './glossary.ts'

/**
 * Terme souligné en pointillé avec une infobulle de glossaire.
 * Survol, focus clavier ou toucher (mobile) l'affichent.
 * L'infobulle est rendue dans <body> en position fixe et recalée dans l'écran : centrée sur le mot,
 * elle sortait à droite (terme en bout de ligne) ou était coupée par une carte à bords masqués.
 */
const W = 256
const M = 12

export function Term({ k, children, light = false }: { k: GlossaryKey; children?: ReactNode; light?: boolean }) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null)
  const anchor = useRef<HTMLSpanElement>(null)
  const tip = useRef<HTMLSpanElement>(null)
  const id = useId()
  const g = GLOSSARY[k]

  useLayoutEffect(() => {
    if (!open) return
    const place = () => {
      const a = anchor.current?.getBoundingClientRect()
      if (!a) return
      const vw = document.documentElement.clientWidth
      const w = Math.min(W, vw - 2 * M)
      const h = tip.current?.offsetHeight ?? 80
      const left = Math.max(M, Math.min(vw - w - M, a.left + a.width / 2 - w / 2))
      // au-dessus du mot si la place le permet, sinon en dessous
      const top = a.top - h - 8 < M ? a.bottom + 8 : a.top - h - 8
      setPos({ left, top })
    }
    place()
    window.addEventListener('scroll', place, true)
    window.addEventListener('resize', place)
    return () => {
      window.removeEventListener('scroll', place, true)
      window.removeEventListener('resize', place)
      setPos(null)
    }
  }, [open])

  return (
    <span className="inline" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span
        ref={anchor}
        role="button"
        tabIndex={0}
        aria-describedby={open ? id : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => { e.stopPropagation(); setOpen(true) }}
        onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false) }}
        className={`cursor-help underline decoration-dotted decoration-1 underline-offset-[3px] ${light ? 'decoration-white/60' : 'decoration-stone-400'}`}
      >
        {children ?? g.term}
      </span>
      {open &&
        createPortal(
          <span
            ref={tip}
            role="tooltip"
            id={id}
            style={{ left: pos?.left ?? -9999, top: pos?.top ?? -9999, width: `min(${W}px, calc(100vw - ${2 * M}px))` }}
            className="pointer-events-none fixed z-[90] block rounded-xl bg-stone-900 px-3 py-2 text-left text-xs font-normal normal-case leading-relaxed tracking-normal text-white shadow-lg"
          >
            <b className="block font-semibold">{g.term}</b>
            {g.def}
          </span>,
          document.body,
        )}
    </span>
  )
}
