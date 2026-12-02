import { Legend, PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'

export default function CompetencyRadar({ data }) {
  return (
    <div className="h-[320px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="72%">
          <PolarGrid stroke="#E1E8F0" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#66758A', fontSize: 11 }} />
          <PolarRadiusAxis domain={[0, 100]} tick={{ fill: '#66758A', fontSize: 10 }} />
          <Radar name="Current (demo)" dataKey="current" stroke="#1D5FA7" fill="#1D5FA7" fillOpacity={0.25} />
          <Radar name="Target" dataKey="target" stroke="#168C83" fill="#168C83" fillOpacity={0.12} />
          <Legend />
          <Tooltip />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
