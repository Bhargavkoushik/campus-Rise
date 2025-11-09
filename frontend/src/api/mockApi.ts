import { Application, Course, Opportunity, QuizQuestion, QuizSubmission, User } from '@/types'
import { mockCourses, mockOpps, mockQuiz, mockUser } from '@/data/mock'

const delay = (ms = 400) => new Promise(res => setTimeout(res, ms))

let opportunities = [...mockOpps]
let courses = [...mockCourses]
let users: Record<string, User> = { [mockUser.email]: mockUser }
let applications: Application[] = []
let submissions: QuizSubmission[] = []
// resume storage (mock): maps resumeId -> stored metadata
let resumes: Record<string, { id: string; userId: string; fileName: string; size: number; mimeType?: string; url?: string; dataUrl?: string }> = {}

export const api = {
  // Auth
  async login(email: string, _password: string, role: 'student' | 'admin' = 'student'): Promise<User> {
    await delay()
    if (!users[email]) {
      const user: User = {
        id: `u_${Object.keys(users).length + 1}`,
        name: email.split('@')[0],
        email,
        role,
        interests: ['frontend']
      }
      users[email] = user
    }
    // if user exists but role passed differs, update to selected role for this mock
    if (users[email] && users[email].role !== role) {
      users[email].role = role
    }
    return users[email]
  },
  async register(name: string, email: string, _password: string, role: 'student' | 'admin' = 'student'): Promise<User> {
    await delay()
    if (users[email]) return users[email]
    const user: User = {
      id: `u_${Object.keys(users).length + 1}`,
      name,
      email,
      role,
      interests: ['frontend']
    }
    users[email] = user
    return user
  },
  async updateProfile(user: User): Promise<User> {
    await delay()
    users[user.email] = user
    return user
  },

  // Opportunities
  async listOpportunities(): Promise<Opportunity[]> {
    await delay()
    return opportunities.map(o => ({
      ...o,
      applied: applications.some(a => a.opportunityId === o.id)
    }))
  },
  // Admin: create, update, delete opportunities
  async createOpportunity(payload: Omit<Opportunity, 'id' | 'postedAt' | 'applied'>): Promise<Opportunity> {
    await delay()
    const id = `opp_${opportunities.length + 1}`
    const opp: Opportunity = { ...payload, id, postedAt: new Date().toISOString(), applied: false }
    opportunities.unshift(opp)
    // notify listeners (UI pages) that opportunities changed
  try { globalThis.dispatchEvent(new CustomEvent('opportunities:changed')) } catch {}
    return opp
  },
  async updateOpportunity(id: string, patch: Partial<Opportunity>): Promise<Opportunity | undefined> {
    await delay()
    const idx = opportunities.findIndex(o => o.id === id)
    if (idx === -1) return undefined
    opportunities[idx] = { ...opportunities[idx], ...patch }
  try { globalThis.dispatchEvent(new CustomEvent('opportunities:changed')) } catch {}
    return opportunities[idx]
  },
  async deleteOpportunity(id: string): Promise<boolean> {
    await delay()
    const before = opportunities.length
    opportunities = opportunities.filter(o => o.id !== id)
  try { globalThis.dispatchEvent(new CustomEvent('opportunities:changed')) } catch {}
    return opportunities.length < before
  },
  async getOpportunity(id: string): Promise<Opportunity | undefined> {
    await delay()
    const opp = opportunities.find(o => o.id === id)
    if (!opp) return
    return {
      ...opp,
      applied: applications.some(a => a.opportunityId === id)
    }
  },
  // apply with optional resume and applicant info
  async apply(userId: string, opportunityId: string, payload?: { resume?: { fileName: string; size: number; mimeType?: string; url?: string }, applicantInfo?: { fullName: string; collegeName: string; email: string; why: string }, applicantAnswers?: Record<string,string> }): Promise<Application> {
    await delay()
    const existing = applications.find(a => a.userId === userId && a.opportunityId === opportunityId)
    if (existing) return existing
    const app: Application = {
      id: `a_${applications.length + 1}`,
      userId,
      opportunityId,
      status: 'applied',
      appliedAt: new Date().toISOString(),
      resume: payload?.resume,
      applicantInfo: payload?.applicantInfo,
      applicantAnswers: payload?.applicantAnswers
    }
    applications.push(app)
    return app
  },
  async myApplications(userId: string): Promise<(Application & { opportunity: Opportunity })[]> {
    await delay()
    return applications
      .filter(a => a.userId === userId)
      .map(a => ({
        ...a,
        opportunity: opportunities.find(o => o.id === a.opportunityId)!
      }))
  },

  // user helpers
  async getUserById(userId: string): Promise<User | undefined> {
    await delay()
    const found = Object.values(users).find(u => u.id === userId)
    return found
  },

  // upload a resume to mock storage and return stored metadata (stable URL)
  async uploadResume(userId: string, payload: { fileName: string; size: number; mimeType?: string; dataUrl?: string }): Promise<{ id: string; fileName: string; size: number; mimeType?: string; url: string }> {
    await delay()
    const id = `r_${Object.keys(resumes).length + 1}`
    const url = `mock://resumes/${id}`
    resumes[id] = { id, userId, fileName: payload.fileName, size: payload.size, mimeType: payload.mimeType, url, dataUrl: payload.dataUrl }
    // associate with user if possible
    const user = Object.values(users).find(u => u.id === userId)
    if (user) {
      user.storedResumeId = id
      users[user.email] = user
    }
    return { id, fileName: payload.fileName, size: payload.size, mimeType: payload.mimeType, url }
  },

  async getStoredResume(userId: string): Promise<{ id: string; fileName: string; size: number; mimeType?: string; url?: string; dataUrl?: string } | undefined> {
    await delay()
    const user = Object.values(users).find(u => u.id === userId)
    if (!user || !user.storedResumeId) return undefined
    return resumes[user.storedResumeId]
  },

  async deleteStoredResume(userId: string): Promise<void> {
    await delay()
    const user = Object.values(users).find(u => u.id === userId)
    if (!user || !user.storedResumeId) return
    delete resumes[user.storedResumeId]
    delete user.storedResumeId
    users[user.email] = user
  },

  // Courses
  // listCourses optionally accepts a userId to enrich courses with per-user progress and badges
  async listCourses(userId?: string): Promise<Course[]> {
    await delay()
    if (!userId) return courses

    // compute progress using quiz submissions as a proxy and some simulated lesson completion
    return courses.map(c => {
      const courseQuestions = mockQuiz.filter(q => q.courseId === c.id)
      const total = courseQuestions.length || 0
      const userSubs = submissions.filter(s => s.userId === userId && s.courseId === c.id)
      // choose latest submission if any
      const latest = userSubs[userSubs.length - 1]
      const quizPercent = latest && total ? Math.round((latest.score / total) * 100) : 0

      // simulate lessons: assume 10 lessons per course for nicer UI if not present
      const simulatedTotalLessons = 10
      // completed lessons heuristic: round quizPercent -> lessons
      const completed = Math.round((quizPercent / 100) * simulatedTotalLessons)

      // badges: unlocked if passed quiz or high percent
      const badges: string[] = []
      if (latest && latest.passed) badges.push('Course Quiz Passed')
      if (quizPercent >= 90) badges.push('Top Performer')
      if (completed === simulatedTotalLessons) badges.push('Course Complete')

      return {
        ...c,
        progressPercent: quizPercent,
        completedLessons: completed,
        totalLessons: simulatedTotalLessons,
        badges
      }
    })
  },
  // Admin: create / update / delete courses (resources)
  async createCourse(payload: Omit<Course, 'id'>): Promise<Course> {
    await delay()
    const id = `c_${courses.length + 1}`
    const c: Course = { ...payload, id }
    courses.unshift(c)
    try { globalThis.dispatchEvent(new CustomEvent('courses:changed')) } catch {}
    return c
  },
  async updateCourse(id: string, patch: Partial<Course>): Promise<Course | undefined> {
    await delay()
    const idx = courses.findIndex(c => c.id === id)
    if (idx === -1) return undefined
    courses[idx] = { ...courses[idx], ...patch }
    try { globalThis.dispatchEvent(new CustomEvent('courses:changed')) } catch {}
    return courses[idx]
  },
  async deleteCourse(id: string): Promise<boolean> {
    await delay()
    const before = courses.length
    courses = courses.filter(c => c.id !== id)
    try { globalThis.dispatchEvent(new CustomEvent('courses:changed')) } catch {}
    return courses.length < before
  },
  async getCourse(id: string): Promise<Course | undefined> {
    await delay()
    return courses.find(c => c.id === id)
  },

  // Quiz
  async listQuizQuestions(courseId: string): Promise<QuizQuestion[]> {
    await delay()
    return mockQuiz.filter(q => q.courseId === courseId)
  },
  // Admin: manage quiz questions
  async createQuizQuestion(q: Omit<QuizQuestion, 'id'>): Promise<QuizQuestion> {
    await delay()
    const id = `q_${mockQuiz.length + 1}`
    const nq: QuizQuestion = { ...q, id }
    mockQuiz.push(nq)
    return nq
  },
  async updateQuizQuestion(id: string, patch: Partial<QuizQuestion>): Promise<QuizQuestion | undefined> {
    await delay()
    const idx = mockQuiz.findIndex(m => m.id === id)
    if (idx === -1) return undefined
    mockQuiz[idx] = { ...mockQuiz[idx], ...patch }
    return mockQuiz[idx]
  },
  async deleteQuizQuestion(id: string): Promise<boolean> {
    await delay()
    const before = mockQuiz.length
    const remaining = mockQuiz.filter(m => m.id !== id)
    // mutate
    mockQuiz.length = 0
    mockQuiz.push(...remaining)
    return mockQuiz.length < before
  },
  async submitQuiz(payload: Omit<QuizSubmission, 'id' | 'score' | 'passed'>): Promise<QuizSubmission> {
    await delay()
    const questions = mockQuiz.filter(q => q.courseId === payload.courseId)
    const score = payload.selected.reduce((acc, sel, i) => acc + (sel === questions[i]?.answerIndex ? 1 : 0), 0)
    const passed = score >= Math.ceil(questions.length * 0.6)
    const sub: QuizSubmission = { ...payload, id: `s_${submissions.length + 1}`, score, passed }
    submissions.push(sub)
    return sub
  },
  async listSubmissions(userId: string): Promise<Array<QuizSubmission & { courseTitle: string; total: number }>> {
    await delay()
    return submissions
      .filter(s => s.userId === userId)
      .map(s => {
        const total = mockQuiz.filter(q => q.courseId === s.courseId).length
        const course = courses.find(c => c.id === s.courseId)
        return { ...s, courseTitle: course?.title ?? s.courseId, total }
      })
  },
  // Admin: list all quiz submissions (with user info)
  async listAllSubmissions(): Promise<Array<QuizSubmission & { courseTitle: string; total: number; userId: string }>> {
    await delay()
    return submissions.map(s => {
      const total = mockQuiz.filter(q => q.courseId === s.courseId).length
      const course = courses.find(c => c.id === s.courseId)
      return { ...s, courseTitle: course?.title ?? s.courseId, total }
    })
  },

  // Admin
  async adminStats() {
    await delay()
    return {
      users: Object.keys(users).length,
      opportunities: opportunities.length,
      applications: applications.length,
      courses: courses.length
    }
  }
}
