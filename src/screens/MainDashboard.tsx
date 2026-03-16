import { Layout } from '../components/Layout';
import { KPICard } from '../components/KPICard';
import { Users, DollarSign, FileText, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface MainDashboardProps {
  userRole: string;
}

const payrollData = [
  { month: 'Jan', amount: 285000 },
  { month: 'Feb', amount: 295000 },
  { month: 'Mar', amount: 310000 },
  { month: 'Apr', amount: 305000 },
  { month: 'May', amount: 320000 },
  { month: 'Jun', amount: 315000 }
];

const taxData = [
  { month: 'Jan', tax: 42000 },
  { month: 'Feb', tax: 45000 },
  { month: 'Mar', tax: 48000 },
  { month: 'Apr', tax: 46000 },
  { month: 'May', tax: 51000 },
  { month: 'Jun', tax: 49000 }
];

export default function MainDashboard({ userRole }: MainDashboardProps) {
  const navigate = useNavigate();

  return (
    <Layout userRole={userRole}>
      <div className="space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">Dashboard Overview</h1>
          <p className="text-gray-600">Monitor your HR, Payroll, and Tax operations</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Employees"
            value="234"
            icon={Users}
            color="blue"
            trend={{ value: '12% from last month', positive: true }}
          />
          <KPICard
            title="Payroll This Month"
            value="PKR 3.2M"
            icon={DollarSign}
            color="green"
            trend={{ value: '5% from last month', positive: true }}
          />
          <KPICard
            title="Tax Due"
            value="PKR 485K"
            icon={FileText}
            color="orange"
            trend={{ value: 'Due in 5 days', positive: false }}
          />
          <KPICard
            title="Pending Approvals"
            value="18"
            icon={AlertCircle}
            color="red"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="primary"
              onClick={() => navigate('/hr/payroll/draft')}
              fullWidth
            >
              Run Payroll
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/hr/employees/add')}
              fullWidth
            >
              Add Employee
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/tax/monthly-report')}
              fullWidth
            >
              Generate Tax Report
            </Button>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Payroll Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={payrollData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Tax Collection</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={taxData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="tax" stroke="#10B981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {[
              { action: 'Payroll approved for June 2025', time: '2 hours ago', user: 'Admin' },
              { action: 'New employee added: John Smith', time: '5 hours ago', user: 'HR Manager' },
              { action: 'Tax report generated for May 2025', time: '1 day ago', user: 'Accountant' },
              { action: 'Leave request approved for Sarah Johnson', time: '1 day ago', user: 'HR Manager' },
              { action: 'Attendance correction submitted', time: '2 days ago', user: 'Employee' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.action}</p>
                  <p className="text-xs text-gray-500">{activity.time} • {activity.user}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-gray-600" />
            <h3 className="text-gray-900">Upcoming Deadlines</h3>
          </div>
          <div className="space-y-3">
            {[
              { task: 'GST/VAT Filing for June 2025', date: 'Dec 15, 2025', priority: 'high' },
              { task: 'Payroll Processing for December', date: 'Dec 25, 2025', priority: 'medium' },
              { task: 'Annual Tax Return Submission', date: 'Dec 31, 2025', priority: 'high' },
              { task: 'Employee Performance Reviews', date: 'Jan 5, 2026', priority: 'low' }
            ].map((deadline, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                  <p className="text-sm text-gray-900">{deadline.task}</p>
                  <p className="text-xs text-gray-500">{deadline.date}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  deadline.priority === 'high' ? 'bg-red-100 text-red-700' :
                  deadline.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {deadline.priority.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}