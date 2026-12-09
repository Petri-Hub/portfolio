import type { EducationRecord, JobRecord } from '@/types/content.types'

export const timelineStartYear = 2019
export const timelineEndYear = 2028

export const jobs: readonly JobRecord[] = [
  {
    id: 'globals',
    organization: 'Globals',
    mark: 'globals',
    startYear: 2024.85,
    endYear: 2026.95,
    isCurrent: true,
    stack: [
      { label: 'Java 17/21', mark: 'openjdk' },
      { label: 'Quarkus', mark: 'quarkus' },
      { label: 'Kubernetes', mark: 'kubernetes' },
      { label: 'Argo CD', mark: 'argo' },
      { label: 'Docker', mark: 'docker' },
      { label: 'Terraform', mark: 'terraform' },
      { label: 'AWS', mark: 'aws' },
      { label: 'TypeScript', mark: 'typescript' },
      { label: 'React Native', mark: 'react' },
      { label: 'Expo', mark: 'expo' },
      { label: 'Next.js', mark: 'nextdotjs' },
      { label: 'PostgreSQL', mark: 'postgresql' },
      { label: 'MongoDB', mark: 'mongodb' },
      { label: 'Redis', mark: 'redis' },
      { label: 'OpenSearch', mark: 'opensearch' },
      { label: 'Keycloak', mark: 'keycloak' },
      { label: 'Flyway', mark: 'flyway' },
      { label: 'Grafana', mark: 'grafana' },
      { label: 'Loki' },
      { label: 'Tempo' },
      { label: 'Prometheus', mark: 'prometheus' },
    ],
  },
  {
    id: 'allinsys',
    organization: 'Allinsys',
    mark: 'allinsys',
    startYear: 2022.5,
    endYear: 2024.8,
    isCurrent: false,
    stack: [
      { label: 'JavaScript', mark: 'javascript' },
      { label: 'jQuery', mark: 'jquery' },
      { label: 'SCSS', mark: 'sass' },
      { label: 'Grunt', mark: 'grunt' },
      { label: 'PHP', mark: 'php' },
      { label: 'AWS S3', mark: 'aws' },
      { label: 'Google Cloud Storage', mark: 'googlecloud' },
      { label: 'Google Maps API' },
      { label: 'GitHub Actions', mark: 'githubactions' },
    ],
  },
]

export const education: readonly EducationRecord[] = [
  {
    id: 'fam',
    startYear: 2024.1,
    endYear: 2027.9,
    showOnTimeline: true,
  },
  {
    id: 'etec',
    startYear: 2019.1,
    endYear: 2021.95,
    showOnTimeline: true,
  },
  {
    id: 'alura',
    startYear: 2021.3,
    endYear: 2026.95,
    showOnTimeline: false,
  },
  {
    id: 'olympiads',
    startYear: 2015.4,
    endYear: 2018.9,
    showOnTimeline: false,
  },
]
