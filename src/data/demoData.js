export const learner = {
  name: 'Ananya Rao',
  role: 'Senior Statistical Officer',
  department: 'Ministry of Statistics & Programme Implementation',
}

export const competencyDomains = [
  { name: 'Statistical Methods', current: 72, target: 85 },
  { name: 'Programming & Analytics', current: 48, target: 80 },
  { name: 'Digital Governance', current: 68, target: 82 },
  { name: 'AI & Machine Learning', current: 39, target: 70 },
  { name: 'Communication & Leadership', current: 76, target: 85 },
]

export const competencies = [
  { name: 'Survey Design', domain: 'Statistical', score: 76, target: 85, date: '12 Aug 2025' },
  { name: 'Survey Sampling', domain: 'Statistical', score: 54, target: 82, date: '12 Aug 2025' },
  { name: 'National Accounts', domain: 'Statistical', score: 72, target: 80, date: '04 Jul 2025' },
  { name: 'Price Statistics', domain: 'Statistical', score: 68, target: 80, date: '04 Jul 2025' },
  { name: 'Labour Statistics', domain: 'Statistical', score: 67, target: 78, date: '04 Jul 2025' },
  { name: 'Agricultural Statistics', domain: 'Statistical', score: 60, target: 78, date: '04 Jul 2025' },
  { name: 'Industrial Statistics', domain: 'Statistical', score: 68, target: 80, date: '04 Jul 2025' },
  { name: 'SDG Indicators', domain: 'Statistical', score: 72, target: 82, date: '18 Jun 2025' },
  { name: 'Metadata Standards', domain: 'Statistical', score: 69, target: 80, date: '18 Jun 2025' },
  { name: 'Data Quality Frameworks', domain: 'Statistical', score: 71, target: 85, date: '18 Jun 2025' },
  { name: 'Python', domain: 'Technical', score: 42, target: 80, date: '12 Aug 2025' },
  { name: 'R', domain: 'Technical', score: 64, target: 75, date: '18 Jun 2025' },
  { name: 'SQL', domain: 'Technical', score: 61, target: 78, date: '18 Jun 2025' },
  { name: 'Stata', domain: 'Technical', score: 65, target: 75, date: '18 Jun 2025' },
  { name: 'SPSS', domain: 'Technical', score: 64, target: 76, date: '18 Jun 2025' },
  { name: 'SAS', domain: 'Technical', score: 62, target: 75, date: '18 Jun 2025' },
  { name: 'GIS', domain: 'Technical', score: 55, target: 72, date: '18 Jun 2025' },
  { name: 'Data Visualization', domain: 'Technical', score: 58, target: 78, date: '12 Aug 2025' },
  { name: 'AI/ML', domain: 'Technical', score: 39, target: 70, date: '12 Aug 2025' },
  { name: 'Cloud Computing', domain: 'Technical', score: 66, target: 78, date: '18 Jun 2025' },
  { name: 'APIs', domain: 'Technical', score: 62, target: 75, date: '18 Jun 2025' },
  { name: 'Open Data', domain: 'Technical', score: 60, target: 75, date: '18 Jun 2025' },
  { name: 'Cybersecurity', domain: 'Digital Governance', score: 62, target: 80, date: '02 Aug 2025' },
  { name: 'Data Privacy', domain: 'Digital Governance', score: 74, target: 82, date: '02 Aug 2025' },
  { name: 'Digital Signatures', domain: 'Digital Governance', score: 74, target: 82, date: '02 Aug 2025' },
  { name: 'Government Cloud', domain: 'Digital Governance', score: 66, target: 78, date: '02 Aug 2025' },
  { name: 'Digital Public Infrastructure', domain: 'Digital Governance', score: 68, target: 78, date: '02 Aug 2025' },
  { name: 'Leadership', domain: 'Behavioural', score: 77, target: 85, date: '24 Jul 2025' },
  { name: 'Communication', domain: 'Behavioural', score: 79, target: 85, date: '24 Jul 2025' },
  { name: 'Project Management', domain: 'Behavioural', score: 66, target: 80, date: '24 Jul 2025' },
  { name: 'Ethics', domain: 'Behavioural', score: 80, target: 85, date: '24 Jul 2025' },
  { name: 'Decision Making', domain: 'Behavioural', score: 73, target: 82, date: '24 Jul 2025' },
  { name: 'Change Management', domain: 'Behavioural', score: 65, target: 80, date: '24 Jul 2025' },
]

export const courses = [
  { id: 1, title: 'Python for Official Statistics', provider: 'iGOT Karmayogi', domain: 'Programming & Analytics', level: 'Intermediate', hours: 12, description: 'Apply Python to data preparation, statistical analysis and reproducible workflows.', progress: 35, tag: 'Recommended' },
  { id: 2, title: 'Survey Sampling: Concepts & Practice', provider: 'NSSTA Recommended', domain: 'Statistical Methods', level: 'Intermediate', hours: 8, description: 'Explore sampling frames, probability designs, estimation and field considerations.', progress: 0, tag: 'Priority' },
  { id: 3, title: 'Data Visualization for Decision Making', provider: 'iGOT Karmayogi', domain: 'Data Visualization', level: 'Beginner', hours: 6, description: 'Communicate statistical findings with clear, accessible charts and narratives.', progress: 0, tag: 'Recommended' },
  { id: 4, title: 'Cybersecurity Awareness for Officials', provider: 'Internal Learning Resource', domain: 'Digital Governance', level: 'Beginner', hours: 3, description: 'Build practical habits for protecting information and using digital services safely.', progress: 0, tag: 'Essential' },
  { id: 5, title: 'Foundations of Data Quality', provider: 'NSSTA Recommended', domain: 'Statistical Methods', level: 'Beginner', hours: 5, description: 'Understand quality dimensions and frameworks for official statistical processes.', progress: 100, tag: 'Completed' },
  { id: 6, title: 'Responsible AI in Public Systems', provider: 'iGOT Karmayogi', domain: 'AI & Machine Learning', level: 'Beginner', hours: 4, description: 'Review responsible and explainable AI principles for public-sector contexts.', progress: 0, tag: 'New' },
]

export const questions = [
  {
    prompt: 'Which sampling method gives every unit in a population a known, non-zero chance of selection?',
    options: ['Convenience sampling', 'Probability sampling', 'Quota sampling', 'Judgment sampling'],
    answer: 1,
    explanation: 'Probability sampling uses a random selection mechanism so every population unit has a known, non-zero selection probability.',
  },
  {
    prompt: 'What is the primary purpose of stratification in a sample design?',
    options: ['Remove the need for a sampling frame', 'Ensure representation of important subgroups', 'Guarantee a 100% response rate', 'Replace data validation'],
    answer: 1,
    explanation: 'Stratification divides a population into meaningful subgroups and samples within each, improving representation and often precision.',
  },
  {
    prompt: 'A sampling frame should ideally be:',
    options: ['A complete and current list of population units', 'A list of only the easiest units to contact', 'Created after results are analysed', 'The same as the final response dataset'],
    answer: 0,
    explanation: 'A good sampling frame accurately covers the target population and is current enough to support selection.',
  },
]

export const activities = [
  { icon: 'check', title: 'Completed Data Quality Foundations', time: 'Yesterday · 42 min', type: 'Learning' },
  { icon: 'play', title: 'Continued Python for Official Statistics', time: '18 Oct · 35 min', type: 'Learning' },
  { icon: 'file', title: 'Completed Statistical Methods assessment', time: '15 Oct · Score 78%', type: 'Assessment' },
]

export const progressMonthly = [
  { month: 'May', hours: 7, score: 58 },
  { month: 'Jun', hours: 11, score: 61 },
  { month: 'Jul', hours: 9, score: 65 },
  { month: 'Aug', hours: 14, score: 69 },
  { month: 'Sep', hours: 12, score: 72 },
  { month: 'Oct', hours: 16, score: 74 },
]

export const courseCompletionTrend = [
  { month: 'May', completed: 1, started: 2 },
  { month: 'Jun', completed: 2, started: 1 },
  { month: 'Jul', completed: 1, started: 2 },
  { month: 'Aug', completed: 1, started: 2 },
  { month: 'Sep', completed: 0, started: 1 },
  { month: 'Oct', completed: 1, started: 2 },
]

export const assessmentScoreTrend = [
  { month: 'May', score: 61 },
  { month: 'Jun', score: 64 },
  { month: 'Jul', score: 67 },
  { month: 'Aug', score: 70 },
  { month: 'Sep', score: 72 },
  { month: 'Oct', score: 74 },
]

export const demoUsers = [
  { name: 'Ananya Rao', department: 'MoSPI', designation: 'Senior Statistical Officer', role: 'Learner', status: 'Active', last: 'Today' },
  { name: 'Vikram Das', department: 'NSO', designation: 'Deputy Director', role: 'Learner', status: 'Active', last: 'Yesterday' },
  { name: 'Meera Nair', department: 'MoSPI', designation: 'Statistical Investigator', role: 'Learner', status: 'Inactive', last: '12 Oct 2025' },
  { name: 'Arjun Sen', department: 'NSSTA', designation: 'Training Officer', role: 'Trainer', status: 'Active', last: '18 Oct 2025' },
  { name: 'Sana Khan', department: 'MoSPI', designation: 'Assistant Director', role: 'Learner', status: 'Active', last: '16 Oct 2025' },
]

export const demoAssessments = [
  { title: 'Statistical Methods Fundamentals', questions: 20, owner: 'Learning team', status: 'Published' },
  { title: 'Data Quality & Metadata', questions: 15, owner: 'NSSTA', status: 'Draft' },
  { title: 'Cybersecurity Awareness', questions: 12, owner: 'Learning team', status: 'Published' },
]

export const adminDepartmentData = [
  { name: 'MoSPI', score: 71, learners: 82 },
  { name: 'NSO', score: 65, learners: 67 },
  { name: 'NSSTA', score: 76, learners: 48 },
  { name: 'Field offices', score: 59, learners: 55 },
]
