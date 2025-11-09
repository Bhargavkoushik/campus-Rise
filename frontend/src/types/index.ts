export type RoleCategory = 'frontend' | 'backend' | 'fullstack' | 'data' | 'mobile' | 'devops'
export type OpportunityType = 'job' | 'internship'

export interface Opportunity {
  id: string
  title: string
  company: string
  location: string
  type: OpportunityType
  category: RoleCategory
  description: string
  requirements: string[]
  postedAt: string
  stipendOrCTC?: string
  applied?: boolean
  // optional deadline for applications
  deadline?: string
  // custom application questions to ask applicants when they apply
  applicationQuestions?: Array<{ id: string; label: string; type: 'text' | 'textarea' | 'file'; key: string }>
}

export interface Application {
  id: string
  opportunityId: string
  userId: string
  status: 'applied' | 'under_review' | 'accepted' | 'rejected'
  appliedAt: string
  // resume metadata stored at application time (file name, size bytes, optional data url for mock)
  resume?: {
    fileName: string
    size: number
    mimeType?: string
    url?: string
  }
  applicantInfo?: {
    fullName: string
    collegeName: string
    email: string
    why: string
  }
  // optional map of extra answers to custom application questions
  applicantAnswers?: Record<string, string>
}

export interface User {
  // optional resume URL; make optional so mocks and older data without this field compile
  resumeUrl?: string | undefined
  id: string
  name: string
  email: string
  avatarUrl?: string
  role: 'student' | 'admin'
  // interests are free-form strings (allow site categories + custom values)
  interests: string[]
  bio?: string
  // optional stored resume reference (points to resume storage entry id)
  storedResumeId?: string
}

export interface Course {
  id: string
  title: string
  provider: string
  category: RoleCategory
  level: 'beginner' | 'intermediate' | 'advanced'
  duration: string
  url: string
  description: string
  // optional per-user progress fields (filled by API when asked with user context)
  progressPercent?: number
  completedLessons?: number
  totalLessons?: number
  badges?: string[]
}

export interface QuizQuestion {
  id: string
  courseId: string
  question: string
  options: string[]
  answerIndex: number
}

export interface QuizSubmission {
  id: string
  courseId: string
  userId: string
  selected: number[]
  score: number
  passed: boolean
}
