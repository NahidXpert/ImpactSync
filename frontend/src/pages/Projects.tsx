import { useEffect, useState } from 'react'
import { Edit3, Plus, Search, Trash2, X } from 'lucide-react'
import { api, type Project } from '../services/api'
import MapView from '../components/MapView'

const empty = {
  name:'', organization:'', description:'', category:'Education', latitude:23.8103, longitude:90.4125,
  radius_km:5, beneficiary_group:'', resource_type:'Education Kits', resource_quantity:100,
  start_date:'2026-01-01', end_date:'2026-12-31', status:'Active'
}

export default function Projects() {
  const [projects,setProjects]=useState<Project[]>([])
  const [search,setSearch]=useState('')
  const [open,setOpen]=useState(false)
  const [editing,setEditing]=useState<Project|null>(null)
  const [form,setForm]=useState<any>(empty)
  const [error,setError]=useState('')
  const load=()=>api.projects().then(setProjects).catch(e=>setError(e.message))
  useEffect(()=>{load()},[])
  const submit=async(e:any)=>{
    e.preventDefault()
    try { editing ? await api.updateProject(editing.id,form) : await api.createProject(form); setOpen(false);setEditing(null);setForm(empty);load() }
    catch(e:any){setError(e.message)}
  }
  const edit=(p:Project)=>{setEditing(p);setForm({...p});setOpen(true)}
  const remove=async(p:Project)=>{if(confirm(`Delete "${p.name}"?`)){await api.deleteProject(p.id);load()}}
  const filtered=projects.filter(p=>`${p.name} ${p.organization} ${p.category}`.toLowerCase().includes(search.toLowerCase()))
  return <div className="page">
    <div className="page-heading"><div><h1>Project Manager</h1><p>Create and manage development projects.</p></div><button className="primary" onClick={()=>{setEditing(null);setForm(empty);setOpen(true)}}><Plus size={17}/>Add project</button></div>
    {error&&<div className="error-state">{error}</div>}
    <section className="card">
      <div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects..."/></div><span>{filtered.length} projects</span></div>
      <div className="table-wrap"><table><thead><tr><th>Project</th><th>Organization</th><th>Category</th><th>Location</th><th>Resources</th><th>Status</th><th/></tr></thead><tbody>
        {filtered.map(p=><tr key={p.id}><td><strong>{p.name}</strong><small>{p.beneficiary_group}</small></td><td>{p.organization}</td><td>{p.category}</td><td>{p.latitude.toFixed(3)}, {p.longitude.toFixed(3)}</td><td>{p.resource_quantity} <small>{p.resource_type}</small></td><td><span className={`status ${p.status.toLowerCase()}`}>{p.status}</span></td><td><button className="icon-btn" onClick={()=>edit(p)} aria-label="Edit project"><Edit3 size={16}/></button><button className="icon-btn danger" onClick={()=>remove(p)} aria-label="Delete project"><Trash2 size={16}/></button></td></tr>)}
      </tbody></table></div>
    </section>
    {open&&<div className="modal-backdrop"><form className="modal" onSubmit={submit}><div className="modal-header"><div><h2>{editing?'Edit project':'Register project'}</h2><p>Click the map to set the coverage location.</p></div><button type="button" className="icon-btn" onClick={()=>setOpen(false)}><X size={18}/></button></div>
      <div className="form-layout"><div className="form-grid">
        {(['name','organization','description','beneficiary_group'] as const).map(field=><label key={field}>{field.replace('_',' ').replace(/\b\w/g,c=>c.toUpperCase())}{field==='description'?<textarea required value={form[field]} onChange={e=>setForm({...form,[field]:e.target.value})}/>:<input required value={form[field]} onChange={e=>setForm({...form,[field]:e.target.value})}/>}</label>)}
        <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Education</option><option>Healthcare</option><option>Nutrition</option><option>Water</option><option>Relief</option></select></label>
        <label>Resource type<select value={form.resource_type} onChange={e=>setForm({...form,resource_type:e.target.value})}><option>Education Kits</option><option>Medical Supplies</option><option>Food Packs</option><option>Clean Water</option></select></label>
        <label>Quantity<input type="number" min="1" required value={form.resource_quantity} onChange={e=>setForm({...form,resource_quantity:+e.target.value})}/></label>
        <label>Coverage radius (km)<input type="number" min="1" max="500" value={form.radius_km} onChange={e=>setForm({...form,radius_km:+e.target.value})}/></label>
        <label>Start date<input type="date" required value={form.start_date} onChange={e=>setForm({...form,start_date:e.target.value})}/></label>
        <label>End date<input type="date" required value={form.end_date} onChange={e=>setForm({...form,end_date:e.target.value})}/></label>
        <label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Active</option><option>Planning</option><option>Completed</option></select></label>
      </div><div className="form-map"><MapView height={300} selectable onSelect={(latitude,longitude)=>setForm({...form,latitude,longitude})}/><div className="coords">Selected: {form.latitude.toFixed(4)}, {form.longitude.toFixed(4)}</div></div></div>
      <div className="modal-actions"><button type="button" className="secondary" onClick={()=>setOpen(false)}>Cancel</button><button className="primary" type="submit">{editing?'Save changes':'Register project'}</button></div>
    </form></div>}
  </div>
}
