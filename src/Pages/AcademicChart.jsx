import { useState } from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'

function AcademicChart() {
  const [timeFilter, setTimeFilter] = useState('6M')

  const chartData = {
    '1M': [
      { month: 'Week 1', performance: 72 },
      { month: 'Week 2', performance: 80 },
      { month: 'Week 3', performance: 68 },
      { month: 'Week 4', performance: 85 },
    ],
    '3M': [
      { month: 'Oct', performance: 72 },
      { month: 'Nov', performance: 80 },
      { month: 'Dec', performance: 88 },
    ],
    '6M': [
      { month: 'Jul', performance: 72 },
      { month: 'Aug', performance: 80 },
      { month: 'Sep', performance: 68 },
      { month: 'Oct', performance: 85 },
      { month: 'Nov', performance: 78 },
      { month: 'Dec', performance: 92 },
    ],
    '1Y': [
      { month: 'Jan', performance: 72 },
      { month: 'Feb', performance: 80 },
      { month: 'Mar', performance: 68 },
      { month: 'Apr', performance: 85 },
      { month: 'May', performance: 78 },
      { month: 'Jun', performance: 92 },
      { month: 'Jul', performance: 75 },
      { month: 'Aug', performance: 83 },
      { month: 'Sep', performance: 88 },
      { month: 'Oct', performance: 79 },
      { month: 'Nov', performance: 86 },
      { month: 'Dec', performance: 94 },
    ],
  }

  return (
    <div className="academic-chart">
      <div className="chart-filters">
        {['1M', '3M', '6M', '1Y'].map((filter) => (
          <button
            key={filter}
            className={timeFilter === filter ? 'active' : ''}
            onClick={() => setTimeFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="chart-body">
        <div className="chart-body-inner">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData[timeFilter]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar
                dataKey="performance"
                fill="#A78BFA"
                barSize={38}
                radius={[8, 8, 0, 0]}
                animationDuration={800}
                animationEasing="ease-in-out"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default AcademicChart