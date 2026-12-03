import { lazy, Suspense, useEffect, type ComponentType } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { Layout } from './components/Layout.tsx'

// une page = un fichier chargé à la demande : le premier affichage est plus rapide.
// Après une mise en ligne, l'ancien fichier peut avoir disparu : on recharge alors la page une fois.
function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  return lazy(() =>
    load()
      .then((m) => {
        try { sessionStorage.removeItem('fidelia-reload') } catch { /* stockage indisponible */ }
        return m
      })
      .catch((err) => {
        try {
          if (!sessionStorage.getItem('fidelia-reload')) {
            sessionStorage.setItem('fidelia-reload', '1')
            location.reload()
            return new Promise<never>(() => {})
          }
        } catch { /* stockage indisponible */ }
        throw err
      }),
  )
}

const Dashboard = lazyPage(() => import('./pages/Dashboard.tsx'))
const Recommendations = lazyPage(() => import('./pages/Recommendations.tsx'))
const Impact = lazyPage(() => import('./pages/Impact.tsx'))
const Donors = lazyPage(() => import('./pages/Donors.tsx'))
const Campaigns = lazyPage(() => import('./pages/Campaigns.tsx'))
const Automations = lazyPage(() => import('./pages/Automations.tsx'))
const Model = lazyPage(() => import('./pages/Model.tsx'))
const Data = lazyPage(() => import('./pages/Data.tsx'))

function PageLoading() {
  return (
    // n'apparaît qu'après 0,4 s : quand la page est déjà préchargée, plus de message qui clignote entre deux écrans
    <p role="status" className="flex items-center gap-2 py-16 text-sm text-stone-500" style={{ animation: 'tour-fade 0.2s ease-out 0.4s both' }}>
      <Loader2 className="size-4 animate-spin" /> Chargement de la page…
    </p>
  )
}

/** Toutes les pages, préchargées juste après le premier affichage : pendant la visite guidée, plus d'écran
 *  « Chargement de la page… » entre deux étapes, et la démo tient même si le wifi coupe ensuite.
 *  On initialise le composant paresseux lui-même (_init) : un simple import() chargeait le fichier, mais React
 *  suspendait quand même une fois au premier affichage de la page (écran blanc d'une fraction de seconde). */
const PAGES = [Dashboard, Recommendations, Impact, Donors, Campaigns, Automations, Model, Data] as unknown as { _init: (p: unknown) => unknown; _payload: unknown }[]

export default function App() {
  useEffect(() => {
    const t = window.setTimeout(() => PAGES.forEach((L) => {
      try { L._init(L._payload) } catch (p) { if (p && typeof (p as Promise<unknown>).then === 'function') (p as Promise<unknown>).then(undefined, () => {}) }
    }), 1200)
    return () => window.clearTimeout(t)
  }, [])
  return (
    <Layout>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/recommandations" element={<Recommendations />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/donateurs" element={<Donors />} />
          <Route path="/campagnes" element={<Campaigns />} />
          <Route path="/automatisations" element={<Automations />} />
          <Route path="/modele" element={<Model />} />
          <Route path="/donnees" element={<Data />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
