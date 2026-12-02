import { Outlet } from 'react-router-dom'
import { APP_NAME, APP_TAGLINE } from '../utils/constants'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-page">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hidden flex-col justify-between bg-navy-dark px-12 py-12 text-white lg:flex">
          <div>
            <p className="text-2xl font-semibold">{APP_NAME}</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/70">{APP_TAGLINE}</p>
          </div>
          <ul className="max-w-md space-y-3 text-sm text-white/75">
            <li>Competency profiles aligned to statistical, technical, digital, and behavioural domains.</li>
            <li>Learning pathways mapped to iGOT Karmayogi and NSSTA-recommended programmes (demo listings until integration).</li>
            <li>Assessment studio UI ready for the team’s AI engine — no model keys in the browser.</li>
          </ul>
        </div>
        <div className="flex items-center justify-center px-4 py-10">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
