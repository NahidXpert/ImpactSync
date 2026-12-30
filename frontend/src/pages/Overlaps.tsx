import { useEffect, useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { api } from '../services/api'
import MapView from '../components/MapView'

export default function Overlaps() {
  const [rows,setRows]=useState<any[]>([])
  const [selected,setSelected]=useState<any>(null)
  const [error,setError]=useState('')
  useEffect(()=>{api.overlaps().then(r=>{setRows(r);setSelected(r[0]||null)}).catch(e=>setError(e.message))},[])
  if(error)return <div className="error-state">{error}</div>
  return <div className="page"><div className="page-heading"><div><h1>Overlap Analyzer</h1><p>Review potentially duplicated or complementary project activity.</p></div></div>
    {rows.length===0?<div className="card empty-state">No significant overlaps detected.</div>:<div className="overlap-layout">
      <section className="card overlap-list">{rows.map(o=><button key={o.id} className={`overlap-row ${selected?.id===o.id?'selected':''}`} onClick={()=>setSelected(o)}><div className={`risk-icon ${o.risk.toLowerCase()}`}><AlertTriangle size={16}/></div><div><strong>{o.project_a.name}</strong><span>vs {o.project_b.name}</span></div><b>{o.score}%</b></button>)}</section>
      {selected&&<section className="card detail-card"><div className="detail-head"><div><span className={`risk-badge ${selected.risk.toLowerCase()}`}>{selected.risk} overlap</span><h2>{selected.project_a.name}</h2><p>Compared with {selected.project_b.name}</p></div><div className="score-ring"><strong>{selected.score}</strong><span>/100</span></div></div>
        <div className="factors">{[['Geography',selected.geographic],['Semantic',selected.semantic],['Beneficiary',selected.beneficiary],['Timeline',selected.timeline]].map(([label,value])=><div key={String(label)}><div><span>{label}</span><strong>{value}%</strong></div><div className="bar"><i style={{width:`${value}%`}}/></div></div>)}</div>
        <div className="comparison"><div><span>Project A</span><strong>{selected.project_a.organization}</strong><p>{selected.project_a.description}</p></div><div><span>Project B</span><strong>{selected.project_b.organization}</strong><p>{selected.project_b.description}</p></div></div>
        <MapView projects={[selected.project_a,selected.project_b]} height={260}/>
        <div className="action-box"><strong>Recommended next action</strong><p>{selected.action}</p><small>Semantic engine: {selected.semantic_engine}</small></div>
      </section>}
    </div>}
  </div>
}
