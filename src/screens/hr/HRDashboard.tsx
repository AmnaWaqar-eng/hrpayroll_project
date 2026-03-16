import { Layout } from '../../components/Layout';
import { KPICard } from '../../components/KPICard';
import { Users, Clock, Calendar, DollarSign, UserCheck, UserX } from 'lucide-react';
import { Button } from '../../components/Button';
import { useNavigate } from 'react-router';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const departmentData = [
  { name: 'Engineering', value: 85, color: '#3B82F6' },
  { name: 'Sales', value: 45, color: '#10B981' },
  { name: 'Marketing', value: 32, color: '#F59E0B' },
  { name: 'HR', value: 28, color: '#8B5CF6' },
  { name: 'Finance', value: 44, color: '#EF4444' }
];

const recentActivities = [
  { employee: 'John Smith', action: 'Clock In', time: '09:00 AM', status: 'on-time' },
  { employee: 'Sarah Johnson', action: 'Leave Applied', time: '08:45 AM', status: 'pending' },
  { employee: 'Mike Wilson', action: 'Clock In', time: '09:15 AM', status: 'late' },
  { employee: 'Emily Brown', action: 'Clock Out', time: '06:00 PM', status: 'completed' }
];

export default function HRDashboard() {
  const navigate = useNavigate();

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">HR Dashboard</h1>
          <p className="text-gray-600">Manage your workforce and HR operations</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Employees"
            value="234"
            icon={Users}
            color="blue"
            trend={{ value: '12 new this month', positive: true }}
          />
          <KPICard
            title="Present Today"
            value="218"
            icon={UserCheck}
            color="green"
            trend={{ value: '93% attendance', positive: true }}
          />
          <KPICard
            title="On Leave"
            value="16"
            icon={Calendar}
            color="orange"
          />
          <KPICard
            title="Payroll Status"
            value="Processing"
            icon={DollarSign}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="primary"
              onClick={() => navigate('/hr/employees/add')}
              fullWidth
            >
              Add Employee
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/hr/payroll/draft')}
              fullWidth
            >
              View Payroll
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/hr/attendance')}
              fullWidth
            >
              Attendance Logs
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Distribution */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Employees by Department</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Recent Activities</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-900">{activity.employee}</p>
                    <p className="text-xs text-gray-500">{activity.action} • {activity.time}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs ${
                    activity.status === 'on-time' ? 'bg-green-100 text-green-700' :
                    activity.status === 'late' ? 'bg-red-100 text-red-700' :
                    activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {activity.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pending Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Pending Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
              <p className="text-2xl text-blue-600 mb-1">8</p>
              <p className="text-sm text-gray-600">Leave Requests</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
              <p className="text-2xl text-orange-600 mb-1">3</p>
              <p className="text-sm text-gray-600">Attendance Corrections</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-colors">
              <p className="text-2xl text-green-600 mb-1">1</p>
              <p className="text-sm text-gray-600">Payroll Approval</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}