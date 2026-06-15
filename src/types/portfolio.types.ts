export interface Project {
  label: string
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
}

export interface Certificate {
  emoji: string
  name: string
  issuer: string
  year: string
  url?: string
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
