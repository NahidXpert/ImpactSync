import { useEffect, useState } from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { api, type Community } from '../services/api'
import MapView from '../components/MapView'

export default function Optimizer(){
  const [data,setData]=useState<any>(null)
  const [communities,setCommunities]=useState<Community[]>([])
  const [error,setError]=useState('')
  useEffect(()=>{Promise.all([api.optimizer(),api.communities()]).then(([d,c])=>{setData(d);setCommunities(c)}).catch(e=>setError(e.message))},[])
  if(error)return <div className="error-state">{error}</div>
  if(!data)return <div className="loading-state">Calculating allocation…</div>
  const chart=[{name:'Demand fulfilled',Before:data.summary.before_fulfilled,After:data.summary.after_fulfilled},{name:'Remaining unmet',Before:data.summary.before_remaining,After:data.summary.after_remaining}]
  return <div className="page"><div className="page-heading"><div><h1>Resource Optimizer</h1><p>Demand-based redistribution estimates. Synthetic data only.</p></div></div>
    <div className="optimizer-layout"><section className="card chart-card"><div className="card-header"><div><h2>Projected impact</h2><p>Before vs. proposed redistribution</p></div><span className="estimate">ESTIMATE</span></div><div className="impact-kpis"><div><span>Utilization before</span><strong>{data.summary.resource_utilization_before}%</strong></div><ArrowRight size={18}/><div><span>Projected utilization</span><strong>{data.summary.resource_utilization_after}%</strong></div></div><div className="chart"><ResponsiveContainer width="100%" height={230}><BarChart data={chart}><CartesianGrid strokeDasharray="3 3" vertical={false}/><XAxis dataKey="name"/><YAxis/><Tooltip/><Legend/><Bar dataKey="Before" fill="#94A3B8" radius={[4,4,0,0]}/><Bar dataKey="After" fill="#14B8A6" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div></section>
      <section className="card map-card"><div className="card-header"><div><h2>Community demand</h2><p>Amber markers indicate unmet demand</p></div></div><MapView communities={communities} height={330}/></section></div>
    <section className="card recommendations-table"><div className="card-header"><div><h2><Sparkles size={18}/> Redistribution recommendations</h2><p>Proposals require participating organization approval</p></div></div><div className="table-wrap"><table><thead><tr><th>Source</th><th>Destination</th><th>Resource</th><th>Quantity</th><th>Distance</th><th>Estimated fulfillment</th></tr></thead><tbody>{data.recommendations.map((r:any,i:number)=><tr key={i}><td><strong>{r.source_organization}</strong><small>{r.source_community}</small></td><td>{r.destination_community}</td><td>{r.resource_type}</td><td><strong>{r.quantity}</strong></td><td>{r.distance_km} km</td><td><span className="fulfillment">{r.estimated_fulfillment}%</span></td></tr>)}</tbody></table></div></section>
  </div>
}
