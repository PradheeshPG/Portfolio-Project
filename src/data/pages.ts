import {
  Award,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  User,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export type PageId =
  | 'home'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'contact'

export interface PageDef {
  id: PageId
  label: string
  icon: LucideIcon
}

export const PAGES: PageDef[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'skills', label: 'Skills', icon: Zap },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
]

export const PAGE_IDS = PAGES.map((p) => p.id)
