import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  Activity, BarChart3, BookOpen, BrainCircuit, BriefcaseBusiness, ChevronDown, ClipboardCheck,
  FileBarChart2, GraduationCap, LayoutDashboard, LogOut, Menu, MessageSquareText, Settings,
  ShieldCheck, Sparkles, Target, Users, X, Bell, Search, UserRound, ChartNoAxesCombined,
} from 'lucide-react'
import { learner } from '../data/demoData'
import ChatBotWidget from './ChatBotWidget'

const learnerItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/competencies', label: 'My Competencies', icon: Target },
  { to: '/skill-gaps', label: 'Skill Gap Analysis', icon: ChartNoAxesCombined },
  { to: '/learning-pathways', label: 'Learning Pathways', icon: Activity },
  { to: '/courses', label: 'Course Catalogue', icon: BookOpen },
  { to: '/assessments', label: 'Assessments & Quizzes', icon: ClipboardCheck },
  { to: '/quiz-studio', label: 'AI Quiz Studio', icon: Sparkles },
  { to: '/learning-progress', label: 'Learning Progress', icon: BarChart3 },
  { to: '/learning-assistant', label: 'AI Learning Assistant', icon: MessageSquareText },
]
const adminItems = [
  { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
  { to: '/admin/analytics', label: 'Workforce Analytics', icon: BarChart3 },
  { to: '/admin/courses', label: 'Course Management', icon: BookOpen },
  { to: '/admin/assessments', label: 'Assessment Management', icon: ClipboardCheck },
  { to: '/admin/users', label: 'User Management', icon: Users },
  { to: '/admin/reports', label: 'Reports', icon: FileBarChart2 },
]

function Brand() {
  return <NavLink className="brand" to="/dashboard" aria-label="SkillSet AI home">
    <span className="brand-mark"><BrainCircuit size={21} strokeWidth={2.2} /></span>
    <span><strong>SkillSet <em>AI</em></strong><small>Learning &amp; Intelligence</small></span>
  </NavLink>
}

function Sidebar({ mobileOpen, close }) {
  const nav = (items) => items.map(({ to, label, icon: Icon }) => (
    <NavLink key={to} to={to} onClick={close} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
      <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
    </NavLink>
  ))
  return <>
    {mobileOpen && <button className="drawer-scrim" aria-label="Close navigation" onClick={close} />}
    <aside className={`sidebar${mobileOpen ? ' sidebar-open' : ''}`}>
      <div className="sidebar-brand"><Brand /><button className="icon-button mobile-close" onClick={close} aria-label="Close menu"><X size={20} /></button></div>
      <div className="demo-label"><span className="live-dot" /> Demonstration workspace</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        <p className="nav-heading">LEARNER</p>
        {nav(learnerItems)}
        <p className="nav-heading admin-heading"><ShieldCheck size={14} /> ADMINISTRATION</p>
        {nav(adminItems)}
      </nav>
      <div className="sidebar-bottom">
        <NavLink className="nav-link" to="/settings" onClick={close}><Settings size={18} /><span>Settings</span></NavLink>
        <div className="sidebar-user">
          <div className="avatar">AR</div><div className="user-text"><strong>{learner.name}</strong><small>Learner account</small></div><ChevronDown size={15} />
        </div>
      </div>
    </aside>
  </>
}

function Topbar({ onMenu }) {
  const navigate = useNavigate()
  const [noticeOpen, setNoticeOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  return <header className="topbar">
    <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={21} /></button>
    <div className="topbar-context"><span className="context-dot" /> Official Statistics Learning Portal</div>
    <div className="topbar-actions">
      <label className="top-search"><Search size={16} /><input aria-label="Search courses and competencies" placeholder="Search anything..." onKeyDown={(e) => { if (e.key === 'Enter' && e.currentTarget.value) navigate(`/courses?q=${encodeURIComponent(e.currentTarget.value)}`) }} /><kbd>⌘ K</kbd></label>
      <div className="popover-wrap">
        <button className="icon-button notification-button" aria-label="Notifications" aria-expanded={noticeOpen} onClick={() => { setNoticeOpen(!noticeOpen); setProfileOpen(false) }}><Bell size={19} /><span className="notification-dot" /></button>
        {noticeOpen && <div className="popover notification-popover"><strong>Notifications</strong><p className="muted small">You are all caught up.</p><div className="notice-item"><span className="notice-icon"><BookOpen size={16} /></span><span><b>New course recommendation</b><small>Survey Sampling · 2 days ago</small></span></div></div>}
      </div>
      <div className="popover-wrap profile-wrap">
        <button className="top-profile" aria-expanded={profileOpen} onClick={() => { setProfileOpen(!profileOpen); setNoticeOpen(false) }}><span className="avatar avatar-small">AR</span><span className="top-profile-name">Ananya Rao</span><ChevronDown size={15} /></button>
        {profileOpen && <div className="popover profile-popover"><strong>{learner.name}</strong><small>{learner.role}</small><NavLink to="/profile" onClick={() => setProfileOpen(false)}><UserRound size={15} /> My profile</NavLink><NavLink to="/settings" onClick={() => setProfileOpen(false)}><Settings size={15} /> Settings</NavLink><NavLink to="/login"><LogOut size={15} /> Sign out</NavLink></div>}
      </div>
    </div>
  </header>
}

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  return <div className="app-shell">
    <Sidebar mobileOpen={mobileOpen} close={() => setMobileOpen(false)} />
    <div className="main-column">
      <Topbar onMenu={() => setMobileOpen(true)} />
      <main className="main-content" key={location.pathname}><Outlet /></main>
      <footer className="app-footer"><span>SkillSet AI · Frontend demonstration</span><span>Not an official Government of India service</span></footer>
    </div>
    <ChatBotWidget />
  </div>
}
