import { Layout } from '../../components/Layout';
import { KPICard } from '../../components/KPICard';
import { DollarSign, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '../../components/Button';
import { useNavigate } from 'react-router';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { calculateAnnualTaxSummary, getMonthlyTaxData, salesTaxRecords2024, taxAlerts } from '../../data/mockData';

export default function TaxDashboard() {
  const navigate = useNavigate();
  const annualSummary = calculateAnnualTaxSummary();
  const decemberData = getMonthlyTaxData('December', 2024);
  
  // Last 6 months tax trend
  const last6Months = ['July', 'August', 'September', 'October', 'November', 'December'];
  const monthlyTax = last6Months.map(month => {
    const data = getMonthlyTaxData(month, 2024);
    return {
      month: month.substring(0, 3),
      tax: data.totalTax
    };
  });

  const taxDistribution = [
    { name: 'Payroll Tax', value: decemberData.payrollTax, color: '#3B82F6' },
    { name: 'Sales Tax', value: decemberData.salesTax, color: '#10B981' },
    { name: 'EOBI', value: decemberData.eobi, color: '#F59E0B' }
  ];

  const activeAlerts = taxAlerts.filter(a => a.status === 'active');
  const highPriorityAlerts = activeAlerts.filter(a => a.priority === 'high');

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">Tax Dashboard</h1>
          <p className="text-gray-600">Monitor tax collection and compliance status</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Tax Collected (This Month)"
            value={`PKR ${(decemberData.totalTax / 1000).toFixed(0)}K`}
            icon={DollarSign}
            color="green"
            trend={{ value: '8% from last month', positive: true }}
          />
          <KPICard
            title="Tax Due"
            value={`PKR ${(decemberData.totalTax / 1000).toFixed(0)}K`}
            icon={AlertTriangle}
            color="orange"
            trend={{ value: 'Due in 16 days', positive: false }}
          />
          <KPICard
            title="Filing Status"
            value="Current"
            icon={CheckCircle}
            color="blue"
          />
          <KPICard
            title="YTD Tax Collection"
            value={`PKR ${(annualSummary.totalTaxCollected / 1000000).toFixed(1)}M`}
            icon={FileText}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="primary"
              onClick={() => navigate('/tax/configuration')}
              fullWidth
            >
              Configure Tax
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/tax/monthly-report')}
              fullWidth
            >
              Generate Report
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/tax/fbr-filing')}
              fullWidth
            >
              FBR Filing
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tax Distribution */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Tax Distribution (This Month)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={taxDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taxDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Trend */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Tax Collection Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyTax}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tax" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Upcoming Tax Deadlines</h3>
          <div className="space-y-3">
            {highPriorityAlerts.map((alert, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex-1">
                  <p className="text-gray-900 mb-1">{alert.title}</p>
                  <p className="text-sm text-gray-500">{alert.description}</p>
                </div>
                <span className={`px-3 py-1 rounded text-sm ${
                  alert.priority === 'high' ? 'bg-red-100 text-red-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {alert.priority.toUpperCase()}
                </span>
              </div>
            ))}
            {highPriorityAlerts.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-green-500" />
                <p>All deadlines are up to date</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Recent Tax Activities</h3>
          <div className="space-y-3">
            {[
              { action: 'Monthly tax report generated for December 2024', time: '2 days ago', user: 'Accountant' },
              { action: 'Sales tax return filed for November 2024', time: '15 days ago', user: 'Accountant' },
              { action: 'Tax configuration updated', time: '20 days ago', user: 'Admin' },
              { action: 'Payroll tax processed for November 2024', time: '1 month ago', user: 'Accountant' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time} • {activity.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
