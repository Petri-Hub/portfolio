import type { HomelabRoleId, HomelabService } from '@/types/content.types'

export const homelabServices: readonly HomelabService[] = [
  { name: 'AI Memory', group: 'applications', role: 'agents' },
  { name: 'Hermes', group: 'applications', role: 'agents' },
  { name: 'Home Assistant', group: 'applications', role: 'tools' },
  { name: 'Lemon Pairing', group: 'applications', role: 'agents' },
  { name: 'Wakapi', group: 'applications', role: 'tools' },
  { name: 'BTOP', group: 'infrastructure', role: 'monitoring' },
  { name: 'cAdvisor', group: 'infrastructure', role: 'monitoring' },
  { name: 'Cloudflared', group: 'infrastructure', role: 'network' },
  { name: 'NGINX', group: 'infrastructure', role: 'network' },
  { name: 'Node Exporter', group: 'infrastructure', role: 'monitoring' },
  { name: 'Prometheus', group: 'infrastructure', role: 'monitoring' },
  { name: 'Rclone', group: 'infrastructure', role: 'network' },
  { name: 'UpSnap', group: 'infrastructure', role: 'tools' },
  { name: 'Lemon Sandbox', group: 'sandboxes', role: 'agents' },
]

/** In the order of the map, from left to right. */
export const homelabRoles: readonly HomelabRoleId[] = ['agents', 'tools', 'network', 'monitoring']
