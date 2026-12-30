import { useEffect, useState } from 'react'
import { AlertTriangle, FolderKanban, HeartHandshake, TrendingUp } from 'lucide-react'
import { api } from '../services/api'
import MapView from '../components/MapView'

export default function Dashboard() {
  const [data, setData] = useState<any>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    api.dashboard().then(setData).catch(e => setError(e.message))
  }, [])
  if (error) return <div className="error-state">{error}</div>
  if (!data) return <div className="loading-state">Loading coordination data…</div>
  const cards = [
    { label: 'Active projects', value: data.active_projects, icon: FolderKanban, tone: 'teal' },
    { label: 'Overlap alerts', value: data.overlap_alerts, icon: AlertTriangle, tone: 'amber' },
    { label: 'Underserved communities', value: data.underserved, icon: HeartHandshake, tone: 'red' },
    { label: 'Resource utilization', value: `${data.resource_utilization}%`, icon: TrendingUp, tone: 'blue' },
  ]
  return (
    <div className="page">
      <div className="page-heading"><div><h1>Coordination Dashboard</h1><p>Monitor projects, gaps and resource coordination opportunities.</p></div></div>
      <div className="kpis">{cards.map(({label,value,icon:Icon,tone}) =>
        <div className="kpi" key={label}><div className={`kpi-icon ${tone}`}><Icon size={20}/></div><div><span>{label}</span><strong>{value}</strong></div></div>
      )}</div>
      <div className="dashboard-grid">
        <section className="card map-card"><div className="card-header"><div><h2>Project coverage</h2><p>Active coverage and community demand</p></div><div className="legend"><span><i className="dot teal"/>Project coverage</span><span><i className="dot amber"/>Underserved</span></div></div>
          <MapView projects={data.projects} communities={data.communities.map((c:any)=>({...c, unmet_demand:c.required_quantity-c.available_supply}))} />
        </section>
        <section className="card recommendations"><div className="card-header"><div><h2>Recent recommendations</h2><p>Highest-priority coordination alerts</p></div></div>
          {data.overlaps.slice(0,5).map((o:any) => <div className="alert-row" key={o.id}><div className={`risk-dot ${o.risk.toLowerCase()}`}/><div><strong>{o.project_a.name}</strong><span>{o.project_b.name}</span></div><b>{o.score}%</b></div>)}
        </section>
      </div>
    </div>
  )
}
