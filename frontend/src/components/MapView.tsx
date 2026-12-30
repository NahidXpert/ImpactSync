import { Circle, MapContainer, Popup, TileLayer, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import type { Community, Project } from '../services/api'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

type Props = {
  projects?: Project[]
  communities?: Community[]
  height?: number
  selectable?: boolean
  onSelect?: (lat: number, lon: number) => void
}

function LocationPicker({ onSelect }: { onSelect: (lat: number, lon: number) => void }) {
  useMapEvents({ click(event) { onSelect(event.latlng.lat, event.latlng.lng) } })
  return null
}

export default function MapView({ projects = [], communities = [], height = 410, selectable, onSelect }: Props) {
  return (
    <MapContainer center={[23.8103, 90.4125]} zoom={10} style={{ height, width: '100%' }} scrollWheelZoom>
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {selectable && onSelect && <LocationPicker onSelect={onSelect} />}
      {projects.map(p => (
        <Circle key={p.id} center={[p.latitude, p.longitude]} radius={p.radius_km * 1000} pathOptions={{ color: '#0F766E', fillColor: '#14B8A6', fillOpacity: 0.12, weight: 2 }}>
          <Popup><strong>{p.name}</strong><br />{p.organization}<br />{p.resource_quantity} {p.resource_type}</Popup>
        </Circle>
      ))}
      {communities.map(c => (
        <Circle key={c.id} center={[c.latitude, c.longitude]} radius={3500} pathOptions={{ color: c.unmet_demand > 0 ? '#D97706' : '#2563EB', fillColor: c.unmet_demand > 0 ? '#F59E0B' : '#3B82F6', fillOpacity: 0.35 }}>
          <Popup><strong>{c.name}</strong><br />Required: {c.required_quantity}<br />Available: {c.available_supply}<br />Unmet: {c.unmet_demand}</Popup>
        </Circle>
      ))}
    </MapContainer>
  )
}
