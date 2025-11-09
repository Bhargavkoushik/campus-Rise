import { Course, Opportunity, QuizQuestion, User } from '@/types'

export const mockUser: User = {
  id: 'u_1',
  name: 'Alex Student',
  email: 'alex@student.edu',
  role: 'student',
  interests: ['frontend', 'fullstack'],
  bio: 'CS undergrad exploring web development.'
}

export const mockOpps: Opportunity[] = [
  {
    id: 'o_1',
    title: 'Frontend Intern',
    company: 'TechNova',
    location: 'Remote',
    type: 'internship',
    category: 'frontend',
    description: 'Work with React and modern tooling.',
    requirements: ['React', 'TypeScript', 'CSS'],
    postedAt: '2025-10-01',
    stipendOrCTC: '₹15,000/mo'
  },
  {
    id: 'o_2',
    title: 'Backend Engineer',
    company: 'DataForge',
    location: 'Hyderabad',
    type: 'job',
    category: 'backend',
    description: 'Build APIs and services with Node.',
    requirements: ['Node.js', 'Express', 'SQL'],
    postedAt: '2025-10-05',
    stipendOrCTC: '₹8 LPA'
  },
  {
    id: 'o_3',
    title: 'Fullstack Developer',
    company: 'CloudWorks',
    location: 'Bengaluru',
    type: 'job',
    category: 'fullstack',
    description: 'Own features end-to-end.',
    requirements: ['React', 'Node', 'PostgreSQL'],
    postedAt: '2025-10-10',
    stipendOrCTC: '₹12 LPA'
  },
  {
    id: 'o_4',
    title: 'Data Analyst Intern',
    company: 'InsightLabs',
    location: 'Remote',
    type: 'internship',
    category: 'data',
    description: 'Analyze datasets, build dashboards, and communicate insights.',
    requirements: ['Python', 'Pandas', 'SQL', 'Excel'],
    postedAt: '2025-10-12',
    stipendOrCTC: '₹18,000/mo'
  },
  {
    id: 'o_5',
    title: 'Mobile App Developer (Android)',
    company: 'AppVerse',
    location: 'Chennai',
    type: 'job',
    category: 'mobile',
    description: 'Build delightful Android apps and collaborate with design.',
    requirements: ['Kotlin', 'Android Studio', 'REST APIs'],
    postedAt: '2025-10-14',
    stipendOrCTC: '₹7.5 LPA'
  },
  {
    id: 'o_6',
    title: 'DevOps Engineer',
    company: 'PipeOps',
    location: 'Pune',
    type: 'job',
    category: 'devops',
    description: 'Own CI/CD pipelines and cloud infrastructure automation.',
    requirements: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'],
    postedAt: '2025-10-15',
    stipendOrCTC: '₹11 LPA'
  },
  {
    id: 'o_7',
    title: 'Fullstack Intern',
    company: 'Startify',
    location: 'Remote',
    type: 'internship',
    category: 'fullstack',
    description: 'Ship features across frontend and backend with mentorship.',
    requirements: ['React', 'Node', 'MongoDB'],
    postedAt: '2025-10-16',
    stipendOrCTC: '₹12,000/mo'
  },
  {
    id: 'o_8',
    title: 'Junior Frontend Engineer',
    company: 'PixelSoft',
    location: 'Bengaluru',
    type: 'job',
    category: 'frontend',
    description: 'Implement responsive UIs and collaborate with UX.',
    requirements: ['React', 'TypeScript', 'Tailwind CSS'],
    postedAt: '2025-10-18',
    stipendOrCTC: '₹6.5 LPA'
  },
  {
    id: 'o_9',
    title: 'Backend Intern (Node)',
    company: 'DataForge',
    location: 'Hyderabad',
    type: 'internship',
    category: 'backend',
    description: 'Contribute to API endpoints and database performance.',
    requirements: ['Node.js', 'Express', 'PostgreSQL'],
    postedAt: '2025-10-19',
    stipendOrCTC: '₹10,000/mo'
  }
]

export const mockCourses: Course[] = [
  {
    id: 'c_1',
    title: 'React for Beginners',
    provider: 'FreeCodeCamp',
    category: 'frontend',
    level: 'beginner',
    duration: '12 hours',
    url: 'https://example.com/react-course',
    description: 'Start your React journey with hands-on projects.'
  },
  {
    id: 'c_2',
    title: 'Node.js API Mastery',
    provider: 'Coursera',
    category: 'backend',
    level: 'intermediate',
    duration: '15 hours',
    url: 'https://example.com/node-course',
    description: 'Learn to build scalable backend services.'
  },
  {
    id: 'c_3',
    title: 'Fullstack Web Bootcamp',
    provider: 'Udemy',
    category: 'fullstack',
    level: 'advanced',
    duration: '25 hours',
    url: 'https://example.com/fullstack-course',
    description: 'From zero to deployment across the stack.'
  },
  {
    id: 'c_4',
    title: 'Data Analysis with Python',
    provider: 'Kaggle Learn',
    category: 'data',
    level: 'beginner',
    duration: '8 hours',
    url: 'https://example.com/data-python',
    description: 'Analyze data using Pandas, visualize and derive insights.'
  },
  {
    id: 'c_5',
    title: 'Android Development with Kotlin',
    provider: 'Udacity',
    category: 'mobile',
    level: 'intermediate',
    duration: '18 hours',
    url: 'https://example.com/android-kotlin',
    description: 'Build Android apps with modern Kotlin best practices.'
  },
  {
    id: 'c_6',
    title: 'DevOps Essentials',
    provider: 'Pluralsight',
    category: 'devops',
    level: 'beginner',
    duration: '10 hours',
    url: 'https://example.com/devops-essentials',
    description: 'Learn CI/CD, containers, and cloud fundamentals.'
  }
]

export const mockQuiz: QuizQuestion[] = [
  // c_1 React (10)
  { id: 'q_1', courseId: 'c_1', question: 'Which hook manages state in function components?', options: ['useMemo', 'useCallback', 'useState', 'useEffect'], answerIndex: 2 },
  { id: 'q_2', courseId: 'c_1', question: 'Which hook is used for side effects?', options: ['useEffect', 'useRef', 'useLayout', 'useId'], answerIndex: 0 },
  { id: 'q_3', courseId: 'c_1', question: 'Which prop passes data to a component?', options: ['state', 'context', 'props', 'memo'], answerIndex: 2 },
  { id: 'q_4', courseId: 'c_1', question: 'What does JSX compile to?', options: ['HTML', 'Virtual DOM', 'function calls', 'XML'], answerIndex: 2 },
  { id: 'q_5', courseId: 'c_1', question: 'Which hook creates a ref?', options: ['useMemo', 'useRef', 'useId', 'useReducer'], answerIndex: 1 },
  { id: 'q_6', courseId: 'c_1', question: 'Which hook memoizes expensive calculations?', options: ['useEffect', 'useMemo', 'useCallback', 'useState'], answerIndex: 1 },
  { id: 'q_7', courseId: 'c_1', question: 'Keys in lists should be:', options: ['Random values', 'Indexes always', 'Stable unique identifiers', 'Component names'], answerIndex: 2 },
  { id: 'q_8', courseId: 'c_1', question: 'React components must be:', options: ['Class only', 'Functions or classes', 'Only functions', 'Only objects'], answerIndex: 1 },
  { id: 'q_9', courseId: 'c_1', question: 'Which hook optimizes callback identity?', options: ['useMemo', 'useCallback', 'useRef', 'useId'], answerIndex: 1 },
  { id: 'q_10', courseId: 'c_1', question: 'What updates UI in React?', options: ['Direct DOM', 'setState/useState', 'window.refresh()', 'forceRender()'], answerIndex: 1 },

  // c_2 Node.js API (10)
  { id: 'q_11', courseId: 'c_2', question: 'Which HTTP method is idempotent?', options: ['POST', 'PATCH', 'DELETE', 'PUT'], answerIndex: 3 },
  { id: 'q_12', courseId: 'c_2', question: 'Express middleware signature is:', options: ['(req, res)', '(req, res, next)', '(res, req, next)', '(req)'], answerIndex: 1 },
  { id: 'q_13', courseId: 'c_2', question: 'Which status code means Created?', options: ['200', '201', '204', '304'], answerIndex: 1 },
  { id: 'q_14', courseId: 'c_2', question: 'To parse JSON body in Express v4.16+:', options: ['express.json()', 'body-parser', 'qs', 'multer'], answerIndex: 0 },
  { id: 'q_15', courseId: 'c_2', question: 'Which DB is relational?', options: ['MongoDB', 'PostgreSQL', 'Redis', 'Neo4j'], answerIndex: 1 },
  { id: 'q_16', courseId: 'c_2', question: 'Which header carries JWTs?', options: ['Content-Type', 'Authorization', 'Accept', 'Cookie'], answerIndex: 1 },
  { id: 'q_17', courseId: 'c_2', question: 'Which library for input validation?', options: ['joi/zod', 'lodash', 'chalk', 'dotenv'], answerIndex: 0 },
  { id: 'q_18', courseId: 'c_2', question: 'What is REST?', options: ['Stateful protocol', 'Architectural style', 'Database type', 'Transport'], answerIndex: 1 },
  { id: 'q_19', courseId: 'c_2', question: 'Which code means No Content?', options: ['200', '201', '204', '400'], answerIndex: 2 },
  { id: 'q_20', courseId: 'c_2', question: 'Rate limiting is used to:', options: ['Cache HTML', 'Prevent abuse', 'Encrypt traffic', 'Redirect users'], answerIndex: 1 },

  // c_3 Fullstack (10)
  { id: 'q_21', courseId: 'c_3', question: 'SPA routing on the client is handled by:', options: ['React Router', 'Apache', 'Nginx', 'Webpack'], answerIndex: 0 },
  { id: 'q_22', courseId: 'c_3', question: 'ORM example for SQL DB:', options: ['Mongoose', 'Prisma', 'Axios', 'Redux'], answerIndex: 1 },
  { id: 'q_23', courseId: 'c_3', question: 'CSRF protects against:', options: ['SQL injection', 'Cross-site request forgery', 'XSS', 'DoS'], answerIndex: 1 },
  { id: 'q_24', courseId: 'c_3', question: 'CORS primarily controls:', options: ['Ports', 'Origins', 'IPs', 'Cookies only'], answerIndex: 1 },
  { id: 'q_25', courseId: 'c_3', question: 'Hashing passwords uses:', options: ['MD5', 'bcrypt/argon2', 'Base64', 'gzip'], answerIndex: 1 },
  { id: 'q_26', courseId: 'c_3', question: 'Build tools like Vite/Webpack:', options: ['Resize images', 'Bundle/transpile code', 'Run DB migrations', 'Start OS services'], answerIndex: 1 },
  { id: 'q_27', courseId: 'c_3', question: 'JWTs should be stored:', options: ['LocalStorage always', 'HTTP-only cookies (safer)', 'In URL', 'In Redux'], answerIndex: 1 },
  { id: 'q_28', courseId: 'c_3', question: 'Frontend state library example:', options: ['Zustand', 'Express', 'Prisma', 'Mongoose'], answerIndex: 0 },
  { id: 'q_29', courseId: 'c_3', question: 'API pagination returns:', options: ['All rows', 'Limited page of rows', 'Only first row', 'Only last row'], answerIndex: 1 },
  { id: 'q_30', courseId: 'c_3', question: 'Which HTTP verb retrieves data?', options: ['GET', 'POST', 'PUT', 'PATCH'], answerIndex: 0 },

  // c_4 Data (10)
  { id: 'q_31', courseId: 'c_4', question: 'Which Pandas object represents tabular data?', options: ['Series', 'DataFrame', 'Tensor', 'List'], answerIndex: 1 },
  { id: 'q_32', courseId: 'c_4', question: 'Missing values in Pandas are represented as:', options: ['None', 'NaN', 'Null', 'Undefined'], answerIndex: 1 },
  { id: 'q_33', courseId: 'c_4', question: 'Which library plots charts in Python?', options: ['NumPy', 'Matplotlib', 'Requests', 'Scikit-text'], answerIndex: 1 },
  { id: 'q_34', courseId: 'c_4', question: 'Group-by operation is used to:', options: ['Join tables', 'Aggregate by keys', 'Sort values', 'Drop columns'], answerIndex: 1 },
  { id: 'q_35', courseId: 'c_4', question: 'Which file formats are common for data?', options: ['PNG, JPG', 'CSV, JSON, Parquet', 'MP3, WAV', 'DOC, PDF'], answerIndex: 1 },
  { id: 'q_36', courseId: 'c_4', question: 'Correlation measures:', options: ['Causation', 'Linear relationship', 'Variance', 'Distribution'], answerIndex: 1 },
  { id: 'q_37', courseId: 'c_4', question: 'SQL SELECT returns:', options: ['New table modification', 'Rows from a table', 'Deletes rows', 'Inserts rows'], answerIndex: 1 },
  { id: 'q_38', courseId: 'c_4', question: 'Normalization helps to:', options: ['Increase redundancy', 'Reduce redundancy', 'Encrypt data', 'Compress files'], answerIndex: 1 },
  { id: 'q_39', courseId: 'c_4', question: 'Which library is for ML in Python?', options: ['Requests', 'Scikit-learn', 'Flask', 'Pillow'], answerIndex: 1 },
  { id: 'q_40', courseId: 'c_4', question: 'A box plot shows:', options: ['Mean only', 'Distribution and outliers', 'Correlation', 'Time series'], answerIndex: 1 },

  // c_5 Android (10)
  { id: 'q_41', courseId: 'c_5', question: 'What is the recommended language for modern Android apps?', options: ['Java', 'Dart', 'Kotlin', 'C#'], answerIndex: 2 },
  { id: 'q_42', courseId: 'c_5', question: 'Which build tool does Android use?', options: ['Maven', 'Gradle', 'Ant', 'Bazel'], answerIndex: 1 },
  { id: 'q_43', courseId: 'c_5', question: 'Jetpack Compose is used for:', options: ['Networking', 'UI toolkit', 'Database', 'Testing'], answerIndex: 1 },
  { id: 'q_44', courseId: 'c_5', question: 'Room is a library for:', options: ['REST calls', 'Local database (SQLite)', 'Animations', 'Push notifications'], answerIndex: 1 },
  { id: 'q_45', courseId: 'c_5', question: 'ViewModel helps with:', options: ['UI state across config changes', 'Image loading', 'Logging', 'Permissions'], answerIndex: 0 },
  { id: 'q_46', courseId: 'c_5', question: 'Recommended architecture is:', options: ['MVC', 'MVVM', 'Monolith', 'Layerless'], answerIndex: 1 },
  { id: 'q_47', courseId: 'c_5', question: 'Coroutines handle:', options: ['Blocking IO only', 'Asynchronous tasks', 'XML parsing', 'UI layouts'], answerIndex: 1 },
  { id: 'q_48', courseId: 'c_5', question: 'Retrofit is used for:', options: ['Database', 'HTTP client', 'Image caching', 'Maps'], answerIndex: 1 },
  { id: 'q_49', courseId: 'c_5', question: 'AndroidManifest.xml declares:', options: ['Server routes', 'App components & permissions', 'Gradle deps', 'Kotlin version'], answerIndex: 1 },
  { id: 'q_50', courseId: 'c_5', question: 'Which file defines app dependencies?', options: ['build.gradle', 'AndroidManifest.xml', 'settings.json', 'Info.plist'], answerIndex: 0 },

  // c_6 DevOps (10)
  { id: 'q_51', courseId: 'c_6', question: 'CI/CD stands for:', options: ['Continuous Integration/Continuous Delivery', 'Code Inspection/Code Debug', 'Cloud Infra/Container Deploy', 'Config Integration/Content Delivery'], answerIndex: 0 },
  { id: 'q_52', courseId: 'c_6', question: 'Docker primarily:', options: ['Virtualizes hardware', 'Containers processes', 'Compiles code', 'Runs tests only'], answerIndex: 1 },
  { id: 'q_53', courseId: 'c_6', question: 'Kubernetes manages:', options: ['Monoliths', 'Container orchestration', 'Static sites', 'Logs only'], answerIndex: 1 },
  { id: 'q_54', courseId: 'c_6', question: 'Infrastructure as Code example:', options: ['Terraform', 'Express', 'React', 'Prisma'], answerIndex: 0 },
  { id: 'q_55', courseId: 'c_6', question: 'A pipeline step that runs tests is:', options: ['Build', 'Test', 'Deploy', 'Monitor'], answerIndex: 1 },
  { id: 'q_56', courseId: 'c_6', question: 'Blue/Green deployment provides:', options: ['Database sharding', 'Zero-downtime releases', 'Cost reduction', 'Code quality'], answerIndex: 1 },
  { id: 'q_57', courseId: 'c_6', question: 'Prometheus is used for:', options: ['Auth', 'Monitoring/metrics', 'Caching', 'Queues'], answerIndex: 1 },
  { id: 'q_58', courseId: 'c_6', question: 'GitHub Actions is a:', options: ['Chat app', 'CI/CD platform', 'DB engine', 'CDN'], answerIndex: 1 },
  { id: 'q_59', courseId: 'c_6', question: 'YAML is commonly used for:', options: ['Images', 'Configuration', 'Binary data', 'SQL queries'], answerIndex: 1 },
  { id: 'q_60', courseId: 'c_6', question: 'Which command builds a Docker image?', options: ['docker start', 'docker run', 'docker build', 'docker exec'], answerIndex: 2 }
]
