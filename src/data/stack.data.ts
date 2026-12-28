import type { StackGroup } from '@/types/content.types'

export const stackGroups: readonly StackGroup[] = [
  {
    id: 'languages',
    items: [
      { label: 'Java 17/21', mark: 'openjdk' },
      { label: 'TypeScript', mark: 'typescript' },
      { label: 'JavaScript', mark: 'javascript' },
      { label: 'Python', mark: 'python' },
    ],
  },
  {
    id: 'frameworks',
    items: [
      { label: 'Quarkus', mark: 'quarkus' },
      { label: 'Next.js', mark: 'nextdotjs' },
      { label: 'NestJS', mark: 'nestjs' },
      { label: 'Astro', mark: 'astro' },
      { label: 'React Native', mark: 'react' },
      { label: 'Node.js', mark: 'nodedotjs' },
    ],
  },
  {
    id: 'infrastructure',
    items: [
      { label: 'Kubernetes', mark: 'kubernetes' },
      { label: 'Argo CD', mark: 'argo' },
      { label: 'Docker', mark: 'docker' },
      { label: 'Terraform', mark: 'terraform' },
      { label: 'AWS', mark: 'aws' },
      { label: 'Keycloak', mark: 'keycloak' },
    ],
  },
  {
    id: 'data',
    items: [
      { label: 'PostgreSQL', mark: 'postgresql' },
      { label: 'MongoDB', mark: 'mongodb' },
      { label: 'Redis', mark: 'redis' },
      { label: 'OpenSearch', mark: 'opensearch' },
      { label: 'Flyway', mark: 'flyway' },
    ],
  },
  {
    id: 'observability',
    items: [
      { label: 'Grafana', mark: 'grafana' },
      { label: 'Loki' },
      { label: 'Tempo' },
      { label: 'Prometheus', mark: 'prometheus' },
      { label: 'Alloy' },
    ],
  },
]
