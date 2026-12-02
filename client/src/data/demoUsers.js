import { ROLES } from '../utils/constants'

export const DEMO_LEARNER = {
  id: 'demo-learner-001',
  name: 'Anita Sharma',
  email: 'anita.sharma@demo.skillsetai.local',
  department: 'National Statistical Office',
  designation: 'Deputy Director',
  cadre: 'Indian Statistical Service',
  role: ROLES.LEARNER,
  avatarInitials: 'AS',
  demo: true,
}

export const DEMO_ADMIN = {
  id: 'demo-admin-001',
  name: 'Rajesh Mehta',
  email: 'rajesh.mehta@demo.skillsetai.local',
  department: 'NSSTA',
  designation: 'Programme Coordinator',
  cadre: 'Training Administration',
  role: ROLES.ADMIN,
  avatarInitials: 'RM',
  demo: true,
}

export const WORKFORCE_USERS = [
  DEMO_LEARNER,
  {
    id: 'u-002',
    name: 'Farhan Qureshi',
    email: 'farhan.q@demo.skillsetai.local',
    department: 'Ministry of Statistics and Programme Implementation',
    designation: 'Assistant Director',
    role: ROLES.LEARNER,
    status: 'active',
    lastActive: '2026-10-24',
    competency: 68,
  },
  {
    id: 'u-003',
    name: 'Meera Iyer',
    email: 'meera.iyer@demo.skillsetai.local',
    department: 'Labour Bureau',
    designation: 'Joint Director',
    role: ROLES.LEARNER,
    status: 'active',
    lastActive: '2026-10-25',
    competency: 81,
  },
  {
    id: 'u-004',
    name: 'Sanjay Patel',
    email: 'sanjay.patel@demo.skillsetai.local',
    department: 'National Sample Survey Office',
    designation: 'Senior Statistical Officer',
    role: ROLES.LEARNER,
    status: 'invited',
    lastActive: '2026-10-12',
    competency: 54,
  },
  {
    id: 'u-005',
    name: 'Priya Nair',
    email: 'priya.nair@demo.skillsetai.local',
    department: 'Central Statistics Office',
    designation: 'Director',
    role: ROLES.LEARNER,
    status: 'active',
    lastActive: '2026-10-26',
    competency: 76,
  },
  DEMO_ADMIN,
]
