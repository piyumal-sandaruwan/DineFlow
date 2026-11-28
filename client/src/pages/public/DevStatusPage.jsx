import { useApiHealth } from '../../hooks/useApiHealth'

function StatusCard({ label, value, detail, state }) {
  const colors = {
    good: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    pending: 'bg-amber-50 text-amber-800 ring-amber-200',
    bad: 'bg-rose-50 text-rose-800 ring-rose-200',
    neutral: 'bg-stone-100 text-stone-700 ring-stone-200',
  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-stone-500">{label}</p>
          <p className="mt-2 text-xl font-semibold tracking-tight text-stone-900">{value}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${colors[state]}`}>
          {state === 'good' ? 'Online' : state === 'pending' ? 'Checking' : state === 'bad' ? 'Unavailable' : 'Waiting'}
        </span>
      </div>
      <p className="mt-3 text-sm text-stone-500">{detail}</p>
    </section>
  )
}

export default function DevStatusPage() {
  const { health, status, error, refresh } = useApiHealth()
  const loading = status === 'loading'
  const apiOk = status === 'success' && health?.status === 'ok'
  const databaseConnected = health?.database === 'connected'

  return (
    <main className="min-h-screen px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold tracking-wide text-stone-600 ring-1 ring-stone-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> DINEFLOW · DEVELOPER CHECK
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">Foundation status</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">
            A quick check that the frontend, API, and database are connected and ready for development.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <StatusCard label="Frontend" value="React + Vite" detail="Development app is running." state="good" />
          <StatusCard
            label="Backend API"
            value={loading ? 'Checking API…' : apiOk ? 'API responding' : 'API unavailable'}
            detail={loading ? 'Requesting GET /api/health.' : apiOk ? health.message || 'Health endpoint responded successfully.' : error || 'The health endpoint did not report healthy.'}
            state={loading ? 'pending' : apiOk ? 'good' : 'bad'}
          />
          <StatusCard
            label="MongoDB"
            value={loading ? 'Checking connection…' : health?.database || 'Unknown'}
            detail={health?.environment ? `Reported by the ${health.environment} backend.` : 'Connection state is reported by the backend.'}
            state={loading ? 'pending' : databaseConnected ? 'good' : status === 'error' ? 'neutral' : 'bad'}
          />
        </div>

        {status === 'error' && (
          <div role="alert" className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            {error} Check that the backend is running and that its CORS client URL allows this frontend.
          </div>
        )}

        {status === 'success' && !databaseConnected && (
          <div role="status" className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            The API is responding, but MongoDB reports “{health.database}”.
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
          <div>
            <p className="font-medium text-stone-900">Health endpoint</p>
            <p className="mt-1 font-mono text-sm text-stone-500">GET {health ? `${health.environment ? 'VITE_API_BASE_URL' : 'API'}/health` : 'VITE_API_BASE_URL/health'}</p>
          </div>
          <button
            type="button"
            onClick={refresh}
            disabled={loading}
            className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 disabled:cursor-wait disabled:opacity-60"
          >
            {loading ? 'Checking…' : 'Check again'}
          </button>
        </div>
        <footer className="mt-8 text-xs text-stone-400">DineFlow development foundation · No restaurant workflows are configured yet.</footer>
      </div>
    </main>
  )
}
