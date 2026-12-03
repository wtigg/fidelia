import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode, type Ref } from 'react'
import { X } from 'lucide-react'

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Logo de l'affiche : cœur et poignée de main vert foncé au trait, sur un carré jaune arrondi */
export function Logo({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cx('grid shrink-0 place-items-center rounded-[28%] bg-gold text-[#0f3a26]', className)}>
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </svg>
    </span>
  )
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-[34px] leading-tight text-stone-900">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-[15px] leading-6 text-stone-600">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">{actions}</div>}
    </div>
  )
}

export function Card({ children, className, title, subtitle, action, id }: { children: ReactNode; className?: string; title?: ReactNode; subtitle?: ReactNode; action?: ReactNode; id?: string }) {
  return (
    <section id={id} className={cx('rounded-2xl border border-stone-200 bg-white', className)}>
      {title && (
        <header className="flex flex-col gap-2 border-b border-stone-100 px-5 py-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <h2 className="titre-barre font-display text-[18px] leading-snug text-stone-900">{title}</h2>
            {subtitle && <p className="mt-1 text-sm leading-5 text-stone-500">{subtitle}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

/** Chiffre clé : libellé, grand nombre, une ligne de contexte. Pas d'icône décorative. */
export function Stat({ label, value, hint, tone = 'default' }: { label: string; value: ReactNode; hint?: ReactNode; tone?: 'default' | 'good' | 'bad' | 'gold' }) {
  const valueCls = { default: 'text-stone-900', good: 'text-brand-600', bad: 'text-rose-600', gold: 'text-stone-900' }[tone]
  return (
    <div className="h-full rounded-2xl border border-stone-200 bg-white p-5">
      <p className="text-sm font-medium text-stone-600">{label}</p>
      <p className={cx('mt-3 font-display text-[32px] leading-none', valueCls)}>{value}</p>
      {hint && <p className="mt-2.5 text-[13px] leading-5 text-stone-500">{hint}</p>}
    </div>
  )
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset', className ?? 'bg-stone-100 text-stone-700 ring-stone-200')}>{children}</span>
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { ref?: Ref<HTMLButtonElement>; variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md' }
export function Button({ variant = 'secondary', size = 'md', className, ...rest }: BtnProps) {
  const v = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 disabled:bg-stone-200 disabled:text-stone-500',
    secondary: 'bg-white text-stone-700 ring-1 ring-inset ring-stone-200 hover:bg-stone-50 disabled:text-stone-400',
    ghost: 'text-stone-600 hover:bg-stone-100 disabled:text-stone-300',
    danger: 'bg-white text-rose-700 ring-1 ring-inset ring-rose-200 hover:bg-rose-50',
  }[variant]
  const s = size === 'sm' ? 'h-8 px-3 text-[13px]' : 'h-9 px-4 text-sm'
  return <button {...rest} className={cx('inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-[background-color,color,transform] active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100', v, s, className)} />
}

/** Barre de probabilité colorée selon l'intensité */
export function ProbBar({ value, color = '#1c794a', width = 'w-24', word }: { value: number; color?: string; width?: string; word?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cx('h-1.5 shrink-0 overflow-hidden rounded-full bg-stone-100', width)}>
        <div className="h-full rounded-full" style={{ width: `${Math.min(100, value * 100)}%`, background: color }} />
      </div>
      <span className="whitespace-nowrap text-[13px] font-medium tabular-nums text-stone-700">
        {value < 0.1 && value > 0 ? (value * 100).toLocaleString('fr-CA', { maximumFractionDigits: 1 }) : Math.round(value * 100)} %{word && <span className="font-normal text-stone-500"> {word}</span>}
      </span>
    </div>
  )
}

export function Tabs<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { value: T; label: ReactNode; count?: number }[] }) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl bg-stone-100 p-1">
      {items.map((it) => (
        <button
          key={it.value}
          onClick={() => onChange(it.value)}
          aria-pressed={value === it.value}
          className={cx(
            'flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors',
            value === it.value ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-800',
          )}
        >
          {it.label}
          {it.count !== undefined && <span className={cx('rounded-md px-1.5 text-xs tabular-nums', value === it.value ? 'bg-stone-100' : 'bg-stone-200/60')}>{it.count.toLocaleString('fr-CA')}</span>}
        </button>
      ))}
    </div>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cx('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-brand-600' : 'bg-stone-300')}
    >
      <span className={cx('absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-150', checked && 'translate-x-5')} />
    </button>
  )
}

export function Drawer({ open, onClose, children, title }: { open: boolean; onClose: () => void; children: ReactNode; title: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  })
  // Échap ferme la fiche ; le focus clavier va sur « Fermer » à l'ouverture
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    // la page derrière la fiche ne défile plus pendant qu'elle est ouverte
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open])
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-brand-900/35" onClick={onClose} />
      <aside data-tour="fiche" role="dialog" aria-modal="true" className="relative flex h-full w-full max-w-2xl flex-col bg-stone-50 shadow-2xl">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
          <div className="min-w-0">{title}</div>
          <Button ref={closeRef} variant="ghost" size="sm" onClick={onClose} aria-label="Fermer">
            <X className="size-4" />
          </Button>
        </header>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </aside>
    </div>
  )
}

export function Empty({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="grid size-11 place-items-center rounded-xl bg-stone-100 text-stone-500">{icon}</div>
      <p className="mt-4 font-medium text-stone-800">{title}</p>
      {children && <div className="mt-1 max-w-sm text-sm text-stone-500">{children}</div>}
    </div>
  )
}

export function Th({ children, className }: { children?: ReactNode; className?: string }) {
  return <th className={cx('px-4 py-3 text-left text-xs font-medium text-stone-500', className)}>{children}</th>
}
export function Td({ children, className }: { children?: ReactNode; className?: string }) {
  return <td className={cx('px-4 py-3 align-middle', className)}>{children}</td>
}

type TipItem = { name?: unknown; value?: unknown; color?: string; dataKey?: unknown; payload?: Record<string, unknown> & { fill?: string } }
/** Infobulle commune des graphiques : pastille de couleur + texte foncé (le jaune « Ponctuel » était illisible sur fond blanc),
 *  ordre du haut vers le bas comme les aires empilées, total facultatif. */
export function ChartTip({ active, payload, label, names, money, unit, total }: { active?: boolean; payload?: TipItem[]; label?: ReactNode; names?: Record<string, string>; money?: boolean; unit?: string; total?: boolean }) {
  if (!active || !payload?.length) return null
  const fmt = (v: number) => (money ? `${Math.round(v).toLocaleString('fr-CA')}\u00a0$` : `${v.toLocaleString('fr-CA')}${unit ? `\u00a0${unit}` : ''}`)
  const items = [...payload].reverse()
  const sum = items.reduce((a, p) => a + Number(p.value ?? 0), 0)
  return (
    <div className="rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs shadow-lg">
      {label != null && label !== '' && <p className="mb-1 font-semibold capitalize text-stone-900">{label}</p>}
      <ul className="space-y-0.5">
        {items.map((p, i) => (
          <li key={i} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-stone-600"><i className="size-2.5 rounded-full" style={{ background: p.payload?.fill ?? p.color }} />{names?.[String(p.dataKey)] ?? String(p.name)}</span>
            <span className="font-medium tabular-nums text-stone-900">{fmt(Number(p.value ?? 0))}</span>
          </li>
        ))}
      </ul>
      {total && items.length > 1 && <p className="mt-1 flex justify-between gap-4 border-t border-stone-100 pt-1 font-semibold text-stone-900"><span>Total</span><span className="tabular-nums">{fmt(sum)}</span></p>}
    </div>
  )
}
