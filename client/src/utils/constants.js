export const APP_NAME = 'SkillSet AI'
export const APP_TAGLINE = 'AI-powered competency assessment and personalized learning for Official Statistics'

export const PROVIDERS = {
  IGOT: 'iGOT Karmayogi',
  NSSTA: 'NSSTA Recommended Training',
  INTERNAL: 'Internal Learning Resource',
}

export const DOMAINS = {
  STATISTICAL: 'Statistical',
  TECHNICAL: 'Technical',
  DIGITAL: 'Digital Governance',
  BEHAVIOURAL: 'Behavioural and Managerial',
}

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

export const ROLES = {
  LEARNER: 'learner',
  ADMIN: 'admin',
}

export const QUIZ_FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
]

export const QUIZ_FILE_EXTENSIONS = ['.pdf', '.docx', '.pptx', '.txt']
export const QUIZ_MAX_FILE_BYTES = 20 * 1024 * 1024

export const QUIZ_STATES = {
  IDLE: 'idle',
  FILE_SELECTED: 'file_selected',
  UPLOADING: 'uploading',
  PROCESSING: 'processing',
  GENERATING: 'generating',
  SUCCESS: 'success',
  FAILURE: 'failure',
  UNSUPPORTED: 'unsupported_format',
  EMPTY: 'empty_document',
  TIMEOUT: 'timeout',
}

export const DEMO_NOTICE =
  'Demonstration data for SkillSet AI frontend review. Not live official statistics or production training records.'
