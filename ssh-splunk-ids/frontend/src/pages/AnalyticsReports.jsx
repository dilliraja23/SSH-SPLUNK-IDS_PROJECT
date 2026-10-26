import { jsPDF } from 'jspdf'
import PageHeader from '../components/PageHeader'
import ChartCard from '../components/ChartCard'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts'

const severityData = [
  { name: 'Critical', value: 2, color: '#ef4444' },
  { name: 'High', value: 8, color: '#f97316' },
  { name: 'Medium', value: 5, color: '#f59e0b' },
  { name: 'Low', value: 12, color: '#06b6d4' },
]

const weeklyTrend = [
  { day: 'Mon', alerts: 4 }, { day: 'Tue', alerts: 7 }, { day: 'Wed', alerts: 3 },
  { day: 'Thu', alerts: 11 }, { day: 'Fri', alerts: 8 }, { day: 'Sat', alerts: 2 }, { day: 'Sun', alerts: 5 },
]

export default function AnalyticsReports() {
  const exportSamplePdf = () => {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' })

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(20)
    doc.text('SSH Splunk IDS - Weekly SOC Report', 40, 48)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    doc.setTextColor(100, 100, 100)
    doc.text('Generated from the analytics dashboard with real PDF export.', 40, 74)

    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Severity Summary', 40, 112)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    const severityLines = [
      'Critical: 2',
      'High: 8',
      'Medium: 5',
      'Low: 12',
    ]
    severityLines.forEach((line, index) => {
      doc.text(line, 56, 136 + index * 18)
    })

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('Weekly Trends', 40, 220)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)
    const weeklyLines = [
      'Mon: 4',
      'Tue: 7',
      'Wed: 3',
      'Thu: 11',
      'Fri: 8',
      'Sat: 2',
      'Sun: 5',
    ]
    weeklyLines.forEach((line, index) => {
      doc.text(line, 56, 244 + index * 18)
    })

    doc.setFont('helvetica', 'italic')
    doc.setFontSize(9)
    doc.setTextColor(120, 120, 120)
    doc.text('Report exported from the SSH Splunk IDS web application.', 40, 780)

    doc.save('ssh-splunk-ids-weekly-report.pdf')
  }

  return (
    <div>
      <PageHeader
        moduleNumber={12}
        title="Analytics & Reports"
        subtitle="Weekly trends, severity breakdown, and exportable SOC reports."
        actions={
          <button
            type="button"
            onClick={exportSamplePdf}
            className="rounded-lg bg-cyan-600 px-3 py-2 text-xs font-medium text-white hover:bg-cyan-500"
          >
            Export Sample PDF
          </button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Alert Severity Distribution" subtitle="Last 7 days">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={severityData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3}>
                {severityData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Weekly Alert Trend" subtitle="All detection types">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }} />
              <Line type="monotone" dataKey="alerts" stroke="#06b6d4" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  )
}
