import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, RotateCcw, ShieldCheck, Target, TrendingUp, X } from 'lucide-react'
import { useStore } from '../../state/store.tsx'
import { MODEL_KINDS } from '../../ml/pipeline.ts'
import type { ModelKind } from '../../lib/types.ts'
import { times } from '../plain/words.ts'
import kdd from '../../data/kdd98.json'
import { Button, Logo, cx } from '../ui.tsx'

/**
 * Visite guidée : écran d'accueil, 7 étapes, écran de fin. Alignée sur le script de démonstration (docs/PRESENTATION.md).
 * Chaque étape ouvre la bonne page, fait défiler jusqu'à la zone utile, l'éclaire (le reste de l'écran s'assombrit)
 * et accroche la bulle juste à côté. Le projecteur et la bulle glissent d'une zone à l'autre.
 * Clavier : flèches gauche et droite, Entrée, Échap.
 */
interface Ctx {
  n: string
  churn: string | null
  used: number
}

/** Chiffres de la vraie base de données (KDD Cup 1998), lus dans le même fichier que la page Modèle IA */
type KddEval = { algorithm: string; ap: number; apDiffVsRfmCI?: [number, number] }
type KddTask = { baseRate: number; selected: string; evaluations: KddEval[]; profit?: { modelTop20: { net: number }; rfmTop20: { net: number } } }
const K = kdd as unknown as { n: number; reactivation: KddTask; hausse: KddTask }
const kddProfit = K.reactivation.profit ? Math.round((K.reactivation.profit.modelTop20.net / K.reactivation.profit.rfmTop20.net - 1) * 100) : null
const kddHausse = (() => {
  const sel = K.hausse.evaluations.find((e) => e.algorithm === K.hausse.selected)
  const rfm = K.hausse.evaluations.find((e) => e.algorithm === 'rfm')
  return sel && rfm ? times(sel.ap / rfm.ap) : null
})()
interface Step {
  to: string
  title: string
  text: (c: Ctx) => ReactNode
  /** zones à éclairer (sélecteurs CSS) : le projecteur couvre leur réunion */
  targets: string[]
  /** zones plus petites sur téléphone, où la bulle prend le bas de l'écran */
  mobileTargets?: string[]
  /** Prépare un brouillon de courriel si aucun n'attend (étape Courriels) */
  needsDraft?: boolean
  /** petite consigne d'action, en or */
  tryIt?: string
}

const METHODE = (
  <span className="mt-2 flex flex-wrap items-center gap-1.5">
    {['récemment', 'souvent', 'beaucoup'].map((t, i) => (
      <span key={t} className="flex items-center gap-1.5 rounded-full bg-stone-100 px-2.5 py-1 text-[12px] font-medium text-stone-800">
        <span className="grid size-4 place-items-center rounded-full bg-white text-[10px] font-semibold">{i + 1}</span>
        {t}
      </span>
    ))}
  </span>
)

/** Ton pitch : un titre qui affirme, une ou deux phrases de preuve. Sophie = la persona de l'affiche (bloc 1). */
const STEPS: Step[] = [
  {
    to: '/',
    title: "Ce qui est en jeu, d'un coup d'œil",
    targets: ['[data-tour="kpi"]'],
    mobileTargets: ['[data-tour="kpi"] > :nth-child(3)', '[data-tour="kpi"] > :nth-child(4)'],
    text: (c) => <>Sophie ouvre Fidélia : {c.n} donateurs déjà analysés. <b>En rouge</b>, les dons mensuels qui risquent de s'arrêter. <b>En vert</b>, ce qu'une campagne de 300 contacts peut récupérer.</>,
  },
  {
    to: '/',
    title: 'Mieux que le tri habituel',
    targets: ['#tour-preuve'],
    mobileTargets: ['#tour-preuve > header', '[data-tour="methode"]'],
    text: (c) => (
      <>
        Sans IA, les organismes mettent en premier ceux qui ont donné :{METHODE}
        <span className="mt-2 block">
          Fidélia lit aussi les courriels ouverts et les paiements échoués.{c.churn && <> Sur nos donateurs fictifs : <b>{c.churn} fois plus</b> de départs repérés.</>}
          {c.used < 4 && <> Là où il ne fait pas mieux, il garde le tri simple.</>}
        </span>
      </>
    ),
  },
  {
    to: '/recommandations',
    title: 'Par qui commencer ? Réglé.',
    targets: ['[data-tour="listes-onglets"]', '#tour-listes thead', '#tour-listes tbody tr:nth-child(4)'],
    mobileTargets: ['[data-tour="listes-onglets"]', '#tour-listes'],
    text: () => <>Une liste par action : relancer, remercier, solliciter, réactiver. Classée par <b>dollars à gagner</b>. Sophie commence en haut.</>,
  },
  {
    to: '/recommandations?type=churn_prevention&fiche=demo',
    title: 'Expliqué, pas une boîte noire',
    targets: ['[data-tour="fiche"]'],
    text: () => <>Le risque d'arrêter, les <b>raisons en mots simples</b>, l'historique (en rouge : les paiements échoués). Sophie comprend, décide, et un clic prépare le courriel.</>,
  },
  {
    to: '/impact',
    title: 'Même effort, 3 fois plus de dons visés',
    targets: ['#capacite', '[data-tour="impact-resultat"]'],
    text: () => <>Le ciblage est mesuré sur des donateurs que le modèle n'a jamais vus. L'effet d'un courriel reste une hypothèse, réglable ici.</>,
    tryIt: 'Faites glisser « Donateurs contactés » de 300 à 100 : l’écart grandit.',
  },
  {
    to: '/modele',
    title: 'Une vraie IA, en direct',
    targets: ['#tour-essai'],
    text: () => <>Le modèle a appris des dons passés et tourne ici, dans le navigateur. Il réagit tout de suite, et dit toujours <b>pourquoi</b>.</>,
    tryIt: 'Baissez « Courriels ouverts », puis montez « Paiements échoués » et « Dernier don » : le risque passe de 1 % à plus de 25 %.',
  },
  {
    to: '/modele?onglet=reel',
    title: 'Vérifié sur une vraie base de données',
    targets: ['#tour-reel', '#tour-reel-stats'],
    mobileTargets: ['#tour-reel'],
    text: () => (
      <>
        Pas seulement sur nos donateurs fictifs : la même méthode, testée sur une base publique de <b>{K.n.toLocaleString('fr-CA')} vrais donateurs</b> (KDD Cup 1998).
        {kddProfit !== null && <> Même budget : <b>+{kddProfit} % de profit</b> par rapport au tri habituel.</>}
        {kddHausse && <> Et pour repérer qui donnera plus, {kddHausse} fois mieux.</>}
      </>
    ),
  },
  {
    to: '/campagnes',
    title: 'Rien ne part sans un humain',
    targets: ['#courriel-editeur'],
    needsDraft: true,
    text: () => <>Le courriel est prêt et parle de la vraie situation du donateur, sans montant inventé. Sophie relit, approuve, envoie. Environ 10 % des donateurs sont mis de côté pour <b>prouver</b> que ça rapporte.</>,
  },
]
/** 0 = accueil, 1 à STEPS.length = étapes, STEPS.length + 1 = fin */
const LAST = STEPS.length + 1

const isSmall = () => typeof window !== 'undefined' && !!window.matchMedia?.('(max-width: 639px)').matches
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

type Box = { x: number; y: number; w: number; h: number }
const PAD = 10
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Réunion des zones visées, suivie à chaque image (défilement, ouverture de la fiche, redimensionnement) */
function useSpotlight(targets: string[] | null, key: number): Box | null {
  const [box, setBox] = useState<Box | null>(null)
  useEffect(() => {
    if (!targets) {
      setBox(null)
      return
    }
    let raf = 0
    let scrolled = false
    const t0 = performance.now()
    const tick = () => {
      const els = targets.map((s) => document.querySelector<HTMLElement>(s)).filter((e): e is HTMLElement => !!e && e.getClientRects().length > 0)
      if (els.length) {
        const rs = els.map((e) => e.getBoundingClientRect())
        const x = Math.min(...rs.map((r) => r.left))
        const y = Math.min(...rs.map((r) => r.top))
        const w = Math.max(...rs.map((r) => r.right)) - x
        const h = Math.max(...rs.map((r) => r.bottom)) - y
        // on attend que la page soit posée (graphiques, fiche) avant de défiler ; le projecteur ne bouge qu'ensuite,
        // sinon il suivait la zone pendant le défilement et sortait de l'écran une demi-seconde
        if (!scrolled) {
          if (performance.now() - t0 < 150) {
            raf = requestAnimationFrame(tick)
            return
          }
          scrolled = true
          // la fiche est un panneau fixe : rien à faire défiler
          if (els[0].dataset.tour !== 'fiche') {
            const top = isSmall() ? 72 : 36
            const dist = Math.abs(y - top)
            // loin (autre page, bas de page) : saut direct ; proche : glissement doux
            window.scrollTo({ top: Math.max(0, y + window.scrollY - top), behavior: reduced() || dist > window.innerHeight * 0.6 ? 'auto' : 'smooth' })
            raf = requestAnimationFrame(tick)
            return
          }
        }
        setBox((b) => (b && Math.abs(b.x - x) < 0.5 && Math.abs(b.y - y) < 0.5 && Math.abs(b.w - w) < 0.5 && Math.abs(b.h - h) < 0.5 ? b : { x, y, w, h }))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return box
}

/** Compteur qui monte de 0 à la valeur (écran d'accueil) */
function CountUp({ to, decimals = 1, ms = 1400 }: { to: number; decimals?: number; ms?: number }) {
  const [v, setV] = useState(() => (reduced() ? to : 0))
  useEffect(() => {
    if (reduced()) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms)
      setV(to * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, ms])
  return <>{v.toLocaleString('fr-CA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>
}

export function GuidedTour({ step, onStep }: { step: number | null; onStep: (s: number | null) => void }) {
  const navigate = useNavigate()
  const { dataset, scores, campaign, donorsById, createDrafts, reports } = useStore()
  const [collapsed, setCollapsed] = useState(false)
  const bubbleRef = useRef<HTMLDivElement>(null)
  const [bubbleH, setBubbleH] = useState(230)
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 1440))
  const [vh, setVh] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 900))

  const inStep = step !== null && step >= 1 && step <= STEPS.length
  const s = inStep ? STEPS[step - 1] : null
  const smallVp = vw < 640
  const box = useSpotlight(s ? (smallVp && s.mobileTargets) || s.targets : null, (step ?? -1) * 2 + (smallVp ? 1 : 0))

  // chiffres réels du modèle pour l'étape « Fidélia fait-il mieux ? » et l'écran de fin
  const ratio = (k: ModelKind) => {
    const r = reports[k]
    const shown = r?.deployed === 'rfm' ? r.selected : r?.deployed
    const ev = r?.evaluations.find((e) => e.algorithm === shown)
    const rfm = r?.evaluations.find((e) => e.algorithm === 'rfm')
    return ev ? ev.ap / Math.max(rfm?.ap ?? 1, 1e-6) : NaN
  }
  const ctx: Ctx = {
    n: dataset.donors.length.toLocaleString('fr-CA'),
    churn: reports.churn?.deployed !== 'rfm' ? times(ratio('churn')) : null,
    used: MODEL_KINDS.filter((k) => reports[k] && reports[k]!.deployed !== 'rfm').length,
  }

  const go = (i: number | null) => {
    onStep(i)
    if (i === null) return
    setCollapsed(false)
    if (i === 0 || i === LAST) {
      if (i === 0) navigate('/')
      return
    }
    const st = STEPS[i - 1]
    if (st.needsDraft && !campaign.some((c) => c.status === 'draft' || c.status === 'approved')) {
      // trois donateurs à relancer : au moins un brouillon, même si l'un d'eux est mis de côté pour mesurer
      const busy = new Set(campaign.map((c) => c.donorId))
      const ids = scores
        .filter((x) => x.action === 'churn_prevention' && donorsById.get(x.donorId)?.emailConsent && !busy.has(x.donorId))
        .slice(0, 3)
        .map((x) => x.donorId)
      if (ids.length) createDrafts(ids)
    }
    navigate(st.to)
  }
  const goRef = useRef(go)
  useEffect(() => {
    goRef.current = go
  })

  // clavier : → et Entrée avancent, ← recule, Échap quitte (sauf dans un curseur ou un champ)
  useEffect(() => {
    if (step === null) return
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      const tag = el?.tagName
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || !!el?.isContentEditable
      if (e.key === 'Escape') onStep(null)
      else if (typing) return
      else if (e.key === 'ArrowRight' || (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'A')) goRef.current(step >= LAST ? null : step + 1)
      else if (e.key === 'ArrowLeft' && step > 0) goRef.current(step - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step, onStep])

  useEffect(() => {
    const onResize = () => {
      setVw(window.innerWidth)
      setVh(window.innerHeight)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  useLayoutEffect(() => {
    const h = bubbleRef.current?.offsetHeight
    if (h && Math.abs(h - bubbleH) > 1) setBubbleH(h)
  })

  if (step === null) return null

  // ---------- écrans d'accueil et de fin ----------
  if (step === 0 || step === LAST) {
    const intro = step === 0
    return (
      <div className="tour-fade fixed inset-0 z-[70] grid place-items-center bg-brand-900/60 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="tour-title">
        <div key={step} className="tour-pop relative w-full max-w-lg overflow-hidden rounded-3xl bg-brand-900 p-7 text-white shadow-2xl ring-1 ring-white/10 sm:p-9">
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-gold/15 blur-3xl" />
          <button onClick={() => go(null)} aria-label="Quitter la visite" className="absolute right-4 top-4 rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
            <X className="size-4" />
          </button>
          <div className="flex items-center gap-2.5">
            <Logo className="size-9" />
            <span className="font-display text-2xl leading-none">Fidélia</span>
          </div>
          {intro ? (
            <>
              <p className="mt-7 font-display text-[64px] leading-none tabular-nums text-gold sm:text-[80px]">
                <CountUp to={43.3} />&nbsp;%
              </p>
              <p className="tour-rise mt-3 text-[15px] leading-relaxed text-white/85" style={{ animationDelay: '200ms' }}>des donateurs seulement redonnent l'année suivante (FEP, données 2025).</p>
              <h2 id="tour-title" className="tour-rise mt-6 font-display text-[26px] leading-tight" style={{ animationDelay: '450ms' }}>Sophie a 2&nbsp;heures par semaine pour 4&nbsp;000&nbsp;donateurs. Par qui commencer&nbsp;?</h2>
              <p className="tour-rise mt-2 text-[15px] leading-relaxed text-white/80" style={{ animationDelay: '600ms' }}>Fidélia lui dit qui relancer, remercier ou solliciter en premier. Et n'utilise l'IA que là où elle fait mieux que le tri habituel.</p>
              <div className="tour-rise mt-8 flex flex-wrap items-center justify-between gap-3" style={{ animationDelay: '800ms' }}>
                <span className="text-xs text-white/55">{STEPS.length} étapes · environ 3 minutes · touches ← →</span>
                <button autoFocus onClick={() => go(1)} className="group flex items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-black/20 transition hover:brightness-105 active:scale-[0.98]">
                  Commencer la visite <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 id="tour-title" className="mt-7 font-display text-[34px] leading-tight">Simple. Mesurable. <span className="text-gold">Responsable.</span></h2>
              <ul className="mt-6 space-y-4">
                {[
                  { icon: Target, t: 'Par qui commencer', d: 'Une liste par action, classée par dollars à gagner.' },
                  { icon: TrendingUp, t: 'Prouvé avant d’être utilisé', d: ctx.churn ? `${ctx.churn} fois plus de départs repérés qu’avec le tri habituel (récent, souvent, beaucoup).` : 'Testé contre la méthode habituelle sur chaque liste.' },
                  { icon: ShieldCheck, t: 'Un humain décide', d: 'Chaque courriel est relu et approuvé avant de partir.' },
                ].map(({ icon: Icon, t, d }, i) => (
                  <li key={t} className="tour-rise flex items-start gap-3" style={{ animationDelay: `${150 + i * 120}ms` }}>
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-gold"><Icon className="size-[18px]" /></span>
                    <span>
                      <span className="block font-semibold">{t}</span>
                      <span className="block text-sm text-white/75">{d}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <button onClick={() => go(1)} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-white/70 hover:bg-white/10 hover:text-white">
                  <RotateCcw className="size-3.5" /> Revoir
                </button>
                <button autoFocus onClick={() => go(null)} className="rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-black/20 transition hover:brightness-105 active:scale-[0.98]">
                  Explorer Fidélia
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  // ---------- étapes : projecteur + bulle ----------
  const st = s!
  const small = vw < 640
  const W = Math.min(392, vw - 32)
  const GAP = 16
  let pos: { top: number; left: number } = { top: vh - bubbleH - 24, left: vw - W - 24 }
  let arrow: 'top' | 'bottom' | 'left' | 'right' | null = null
  if (!small && box) {
    const clampX = (x: number) => Math.max(16, Math.min(vw - W - 16, x))
    const clampY = (y: number) => Math.max(16, Math.min(vh - bubbleH - 16, y))
    const visTop = Math.max(box.y, 0)
    const visBot = Math.min(box.y + box.h, vh)
    const midY = (visTop + visBot) / 2
    const cx0 = box.x + box.w / 2 - W / 2
    if (box.y + box.h + PAD + GAP + bubbleH < vh - 8) {
      pos = { top: box.y + box.h + PAD + GAP, left: clampX(cx0) }
      arrow = 'top'
    } else if (box.x + box.w + PAD + GAP + W < vw - 8) {
      pos = { top: clampY(midY - bubbleH / 2), left: box.x + box.w + PAD + GAP }
      arrow = 'left'
    } else if (box.x - PAD - GAP - W > 8) {
      pos = { top: clampY(midY - bubbleH / 2), left: box.x - PAD - GAP - W }
      arrow = 'right'
    } else if (box.y - PAD - GAP - bubbleH > 8) {
      pos = { top: box.y - PAD - GAP - bubbleH, left: clampX(cx0) }
      arrow = 'bottom'
    }
  }
  const anim = reduced() ? undefined : `top 0.6s ${EASE}, left 0.6s ${EASE}, width 0.6s ${EASE}, height 0.6s ${EASE}`
  const arrowX = box ? Math.max(20, Math.min(W - 32, box.x + box.w / 2 - pos.left - 6)) : 20
  const arrowY = Math.max(20, Math.min(bubbleH - 32, (box ? (Math.max(box.y, 0) + Math.min(box.y + box.h, vh)) / 2 : 0) - pos.top - 6))
  const arrowStyle: CSSProperties | undefined =
    arrow === 'top' ? { top: -6, left: arrowX } : arrow === 'bottom' ? { bottom: -6, left: arrowX } : arrow === 'left' ? { left: -6, top: arrowY } : arrow === 'right' ? { right: -6, top: arrowY } : undefined

  const next = (
    <Button variant="primary" size="sm" onClick={() => go(step + 1)} className="group">
      {step === STEPS.length ? 'Terminer' : 'Suivant'} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Button>
  )

  return (
    <>
      {/* projecteur : un trou lumineux dans un voile sombre, qui glisse d'une zone à l'autre ; les clics passent au travers */}
      {box ? (
        <div
          aria-hidden
          className="tour-ring pointer-events-none fixed z-[60] rounded-[20px]"
          style={{ top: box.y - PAD, left: box.x - PAD, width: box.w + PAD * 2, height: box.h + PAD * 2, boxShadow: '0 0 0 9999px rgba(8, 28, 18, 0.58)', transition: anim }}
        />
      ) : (
        <div aria-hidden className="tour-fade pointer-events-none fixed inset-0 z-[60] bg-[rgba(8,28,18,0.58)]" />
      )}

      {small && collapsed ? (
        <div role="dialog" aria-modal="false" aria-labelledby="tour-title" className="fixed inset-x-3 bottom-3 z-[70] flex items-center gap-2 rounded-2xl bg-white p-2.5 shadow-2xl ring-1 ring-black/5">
          <button onClick={() => setCollapsed(false)} className="flex min-w-0 flex-1 items-center gap-2 text-left" aria-label="Afficher l'explication">
            <ChevronUp className="size-4 shrink-0 text-brand-600" />
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold text-brand-600">Étape {step} sur {STEPS.length}</span>
              <span id="tour-title" className="block truncate text-sm font-semibold text-stone-900">{st.title}</span>
            </span>
          </button>
          {next}
        </div>
      ) : (
        <div
          ref={bubbleRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="tour-title"
          className={cx('fixed z-[70] rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(8,28,18,0.5)] ring-1 ring-black/5', small && 'inset-x-3 bottom-3')}
          style={small ? undefined : { top: pos.top, left: pos.left, width: W, transition: anim }}
        >
          {arrowStyle && !small && <span aria-hidden className="absolute size-3 rotate-45 bg-white" style={{ ...arrowStyle, transition: anim }} />}
          <div className="relative h-1 overflow-hidden rounded-t-2xl bg-stone-100">
            <div className="h-full bg-gradient-to-r from-brand-500 to-gold" style={{ width: `${(step / STEPS.length) * 100}%`, transition: reduced() ? undefined : `width 0.6s ${EASE}` }} />
          </div>
          <div key={step} className="tour-rise relative p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tabular-nums text-brand-600">Étape {step} sur {STEPS.length}</p>
                <h2 id="tour-title" className="mt-1 font-display text-xl leading-snug text-stone-900">{st.title}</h2>
              </div>
              <div className="-mr-1.5 -mt-1 flex">
                {small && (
                  <button onClick={() => setCollapsed(true)} aria-label="Replier la bulle" className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700">
                    <ChevronDown className="size-4" />
                  </button>
                )}
                <button onClick={() => go(null)} aria-label="Quitter la visite" className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700">
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed text-stone-700">{st.text(ctx)}</p>
            {st.tryIt && (
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-gold-50 px-3 py-2 text-[13px] font-medium leading-snug text-brand-900">
                <span className="tour-ping mt-1 size-2 shrink-0 rounded-full bg-gold" />
                {st.tryIt}
              </p>
            )}
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1" aria-hidden>
                {STEPS.map((_, i) => (
                  <span key={i} className={cx('h-1.5 rounded-full transition-all duration-500', i + 1 === step ? 'w-5 bg-brand-500' : i + 1 < step ? 'w-1.5 bg-brand-200' : 'w-1.5 bg-stone-200')} />
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => go(step - 1)} aria-label="Étape précédente">
                  <ArrowLeft className="size-3.5" />
                </Button>
                {next}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
