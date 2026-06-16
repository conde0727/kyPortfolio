export interface Project {
  label: string
  title: string
  description: string
  tags: string[]
  image?: string
  liveUrl?: string
  githubUrl?: string
}

export interface Certificate {
  name: string
  image: string // path to certificate image, e.g. import from assets/certs/
}

export interface Skill {
  category: 'Languages' | 'Frameworks & Tools' | 'Microsoft Power Platform'
  items: string[]
}

export interface LearningItem {
  name: string
  progress: number // 1–5
}

export interface Goal {
  label: string
  done: boolean
}

export interface Photo {
  src: string
  alt: string
}

export interface Service {
  emoji: string
  title: string
  description: string
}
