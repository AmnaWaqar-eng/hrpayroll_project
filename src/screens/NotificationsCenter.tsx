import { Layout } from '../components/Layout';
import { Bell, AlertCircle, CheckCircle, Info, Trash2 } from 'lucide-react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

const notifications = [
  {
    id: 1,
    type: 'alert',
    title: 'Tax Filing Deadline Approaching',
    message: 'GST/VAT filing for June 2025 is due in 2 days',
    time: '10 minutes ago',
    read: false
  },
  {
    id: 2,
    type: 'success',
    title: 'Payroll Approved',
    message: 'Payroll for June 2025 has been successfully approved and processed',
    time: '2 hours ago',
    read: false
  },
  {
    id: 3,
    type: 'info',
    title: 'New Employee Onboarded',
    message: 'John Smith has been added to the HR system',
    time: '5 hours ago',
    read: true
  },
  {
    id: 4,
    type: 'alert',
    title: 'Pending Leave Approvals',
    message: 'You have 5 leave requests waiting for approval',
    time: '1 day ago',
    read: true
  },
  {
    id: 5,
    type: 'info',
    title: 'System Update',
    message: 'HRMS Pro will be updated tonight at 2 AM. Expected downtime: 30 minutes',
    time: '1 day ago',
    read: true
  },
  {
    id: 6,
    type: 'success',
    title: 'Tax Report Generated',
    message: 'Monthly tax report for May 2025 is ready for download',
    time: '2 days ago',
    read: true
  }
];

export default function NotificationsCenter() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertCircle className="w-5 h-5 text-orange-600" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Notifications</h1>
            <p className="text-gray-600">Stay updated with system alerts and important messages</p>
          </div>
          <Button variant="secondary" size="sm">Mark All as Read</Button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-4 hover:bg-gray-50 transition-colors ${
                !notification.read ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className="text-gray-900">{notification.title}</h3>
                    {!notification.read && (
                      <Badge variant="info" size="sm">New</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-500">{notification.time}</p>
                </div>
                <button className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-600">You're all caught up!</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
