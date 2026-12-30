import { BrowserRouter, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import { BarChart3, Layers3, MapPinned, SlidersHorizontal } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Overlaps from './pages/Overlaps'
import Optimizer from './pages/Optimizer'

const nav = [
  { to: '/', label: 'Dashboard', icon: BarChart3 },
  { to: '/projects', label: 'Project Manager', icon: Layers3 },
  { to: '/overlaps', label: 'Overlap Analyzer', icon: MapPinned },
  { to: '/optimizer', label: 'Resource Optimizer', icon: SlidersHorizontal },
]

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark"><MapPinned size={20} /></div>
            <div><strong>ImpactSync</strong><span>Coordinate better. Impact more.</span></div>
          </div>
          <nav>
            {nav.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                <Icon size={18} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="demo-note"><span>DEMO WORKSPACE</span><small>Synthetic Bangladesh data</small></div>
        </aside>
        <main className="main">
          <header className="topbar">
            <div>
              <div className="eyebrow">SDG 17 · Partnerships for the Goals</div>
              <div className="topbar-title">Coordination workspace</div>
            </div>
            <div className="status-pill"><span /> API connected</div>
          </header>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/overlaps" element={<Overlaps />} />
            <Route path="/optimizer" element={<Optimizer />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
