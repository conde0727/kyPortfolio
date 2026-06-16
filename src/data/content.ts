import type { Project, Certificate, LearningItem, Goal, Photo, Service } from '../types/portfolio.types'

// Profile photo
import profilePhotoSrc from '../assets/photos/profile-nobg.png'

// Project screenshots
import healthCardGoImg from '../assets/projects/d15f6ae3-995d-4c46-aaf6-f903f651d9c1.jfif'
import vendorPortalImg from '../assets/projects/e96bd072-1f29-46f0-868c-4f3ee8d47e8c.jfif'

// Certificate images
import cert1 from '../assets/certs/150d0a1a-788f-4f9c-a611-3339878ae618.jfif'
import cert2 from '../assets/certs/1d615629-1abf-451a-aef9-1d4c27a79f8b.jfif'
import cert3 from '../assets/certs/3f54e3be-0ebf-4aac-ae90-8971d30a5d17.jfif'
import cert4 from '../assets/certs/7fcd591f-07a0-4fd2-9f62-55c7253573a8.jfif'
import cert5 from '../assets/certs/98cec498-370a-47d2-af1f-213e0f127e1c.jfif'
import cert6 from '../assets/certs/9caf3163-b6db-4c10-96d5-ad1c5876e461.jfif'
import cert7 from '../assets/certs/c47b48b9-384d-4894-a25f-065c04dd63a3.jfif'

// Gallery photos
import gallery1 from '../assets/photos/1210767e-a993-4f2b-bda4-8c24b07f1700.jfif'
import gallery2 from '../assets/photos/3222b5ca-0af3-43a1-a0ef-3312395ae6b9.jfif'
import gallery3 from '../assets/photos/66a53e0c-a013-44ca-81ef-4919ebb7f4b3.jfif'
import gallery4 from '../assets/photos/6b907ac5-3618-4b6d-a369-be5ec56afd7e.jfif'
import gallery6 from '../assets/photos/7fa9b988-a7ff-49b4-8c95-507e9dccaf19.jfif'
import gallery7 from '../assets/photos/99fd9a32-2818-42e1-9055-3a1618e5062c.jfif'
import gallery8 from '../assets/photos/b11ccf12-3b6c-4fe5-b032-8ff06eb5d3f2.jfif'
import gallery9 from '../assets/photos/c6fb7cf3-ec99-498f-ac84-ba7e05f055a7.jfif'
import gallery10 from '../assets/photos/db387537-13dc-4663-8d32-8d1abe476b24.jfif'
import gallery11 from '../assets/photos/dc9b1819-0d5e-4e60-8de9-c6a22504e7b0.jfif'
import gallery12 from '../assets/photos/ebc6c346-c6a7-4e74-a39c-10d20fb807d7.jfif'
import gallery13 from '../assets/photos/fce2fe6a-fde1-45b4-a4fc-7d30afffb732.jfif'
import gallery14 from '../assets/photos/ff791f2f-4374-463d-8cb2-a9cfad6b1c3e.jfif'

export const about = {
  paragraphs: [
    "Hi, I'm Kyla Marie S. Conde. I'm currently taking up Bachelor of Science in Information Technology at Davao del Norte State College. I have a strong interest in both technology and creativity, and I love finding ways to combine the two through system building, digital tools, and content creation.",
    "I have worked as an Appointment Setter for a 3D rendering company, an experience that helped me develop my communication, attention to detail, and professionalism. I am someone who values continuous growth and I am always open to new opportunities that challenge me to become better in what I do.",
  ],
}

export const projects: Project[] = [
  {
    label: 'Capstone · 2024',
    title: 'HealthCardGo',
    description:
      'City health card scheduling system for Panabo City Health Office. Features SARIMA predictive analytics, geo heatmaps, and multilingual support (EN / TL / BIS).',
    tags: ['React', 'TypeScript', 'Supabase', 'SARIMA', 'GeoAnalytics'],
    image: vendorPortalImg,
    liveUrl: undefined,
    githubUrl: undefined,
  },
  {
    label: 'Microsoft Power Tools · 2024',
    title: 'IT Vendor & Financial Management Portal',
    description:
      'Vendor billing, contracts, subscriptions, and procurement tracking with automated workflows and real-time PowerBI dashboards.',
    tags: ['Power Apps', 'Power Automate', 'SharePoint', 'PowerBI'],
    image: healthCardGoImg,
    liveUrl: undefined,
    githubUrl: undefined,
  },
]

export const certificates: Certificate[] = [
  // TODO: Update each name to match the actual certificate title
  { name: 'Certificate 1', image: cert6 },
  { name: 'Certificate 2', image: cert4 },
  { name: 'Certificate 3', image: cert1 },
  { name: 'Certificate 4', image: cert2 },
  { name: 'Certificate 5', image: cert3 },
  { name: 'Certificate 6', image: cert5 },
  { name: 'Certificate 7', image: cert7 },
]

export const skills = {
  Languages: ['HTML', 'CSS', 'JavaScript', 'Java', 'PHP'],
  'Frameworks & Tools': ['React', 'Supabase', 'Vercel'],
  'Microsoft Power Platform': ['Power Apps', 'Power Automate', 'SharePoint', 'PowerBI'],
}

export const learningItems: LearningItem[] = [
  { name: 'Learning Item 1', progress: 3 },
  { name: 'Learning Item 2', progress: 2 },
  { name: 'Learning Item 3', progress: 4 },
  { name: 'Learning Item 4', progress: 1 },
]

export const goals: Goal[] = [
  { label: 'Goal 1', done: true },
  { label: 'Goal 2', done: true },
  { label: 'Goal 3', done: false },
  { label: 'Goal 4', done: false },
  { label: 'Goal 5', done: false },
]

export const services: Service[] = [
  {
    emoji: '🎨',
    title: 'Graphic Design',
    description: 'Creating visuals, posters, presentations, and digital assets using Canva and design tools.',
  },
  {
    emoji: '💻',
    title: 'UI Design',
    description: 'Designing clean, user-friendly interfaces that are both functional and visually appealing.',
  },
  {
    emoji: '🌐',
    title: 'Web Development',
    description: 'Building responsive web apps using React, TypeScript, and Supabase.',
  },
  {
    emoji: '📋',
    title: 'Data Entry & Formatting',
    description: 'Accurate and efficient data entry, document formatting, and file organization.',
  },
]

export const photos: Photo[] = [
  { src: gallery11, alt: 'Gallery photo 1' },
  { src: gallery12, alt: 'Gallery photo 2' },
  { src: gallery13, alt: 'Gallery photo 3' },
  { src: gallery1, alt: 'Gallery photo 4' },
  { src: gallery6, alt: 'Gallery photo 5' },
  { src: gallery8, alt: 'Gallery photo 6' },
  { src: gallery14, alt: 'Gallery photo 7' },
  { src: gallery2, alt: 'Gallery photo 8' },
  { src: gallery3, alt: 'Gallery photo 9' },
  { src: gallery4, alt: 'Gallery photo 10' },
  { src: gallery10, alt: 'Gallery photo 11' },
  { src: gallery7, alt: 'Gallery photo 12' },
  { src: gallery9, alt: 'Gallery photo 13' },
]

export const profilePhoto: string | undefined = profilePhotoSrc

export const socialLinks = {
  github: 'https://github.com/conde0727',
  linkedin: '#', // TODO: Replace with real LinkedIn profile URL
  email: 'condekylamarie327@gmail.com',
  cv: '/cv.pdf',
}
