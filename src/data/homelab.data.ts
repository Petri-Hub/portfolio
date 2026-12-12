import type { HomelabService } from '@/types/content.types'

export const homelabServices: readonly HomelabService[] = [
  { name: 'AI Memory', group: 'applications' },
  { name: 'Hermes', group: 'applications' },
  { name: 'Home Assistant', group: 'applications' },
  { name: 'Lemon Pairing', group: 'applications' },
  { name: 'Wakapi', group: 'applications' },
  { name: 'BTOP', group: 'infrastructure' },
  { name: 'cAdvisor', group: 'infrastructure' },
  { name: 'Cloudflared', group: 'infrastructure' },
  { name: 'NGINX', group: 'infrastructure' },
  { name: 'Node Exporter', group: 'infrastructure' },
  { name: 'Prometheus', group: 'infrastructure' },
  { name: 'Rclone', group: 'infrastructure' },
  { name: 'UpSnap', group: 'infrastructure' },
  { name: 'Lemon Sandbox', group: 'sandboxes' },
]
