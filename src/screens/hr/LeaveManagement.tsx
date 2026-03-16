import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { CheckCircle, XCircle, Settings } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';

export default function LeaveManagement() {
  const [leaveRequests, setLeaveRequests] = useState([
    { id: 1, employee: 'John Smith', type: 'Annual Leave', startDate: '2025-12-20', endDate: '2025-12-24', days: 5, status: 'pending', reason: 'Family vacation', isPaid: true, usedAnnual: 5, totalAnnual: 20 },
    { id: 2, employee: 'Sarah Johnson', type: 'Sick Leave', startDate: '2025-12-15', endDate: '2025-12-15', days: 1, status: 'approved', reason: 'Medical appointment', isPaid: true, usedSick: 3, totalSick: 10 },
    { id: 3, employee: 'Mike Wilson', type: 'Casual Leave', startDate: '2025-12-18', endDate: '2025-12-19', days: 2, status: 'pending', reason: 'Personal matters', isPaid: true, usedCasual: 2, totalCasual: 5 },
    { id: 4, employee: 'Emily Brown', type: 'Annual Leave', startDate: '2025-12-10', endDate: '2025-12-14', days: 5, status: 'approved', reason: 'Wedding', isPaid: true, usedAnnual: 15, totalAnnual: 20 },
    { id: 5, employee: 'David Lee', type: 'Annual Leave', startDate: '2025-12-16', endDate: '2025-12-20', days: 5, status: 'pending', reason: 'Personal', isPaid: false, usedAnnual: 20, totalAnnual: 20 } // Unpaid - exceeded limit
  ]);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [leaveSettings, setLeaveSettings] = useState({
    annualLeave: 20,
    sickLeave: 10,
    casualLeave: 5
  });

  const handleApprove = (id: number) => {
    const leave = leaveRequests.find(req => req.id === id);
    if (leave) {
      let message = `Leave request approved successfully!`;
      if (!leave.isPaid) {
        const dailySalary = 3000; // Example daily salary
        const deduction = dailySalary * leave.days;
        message += `\n\nNote: This is an UNPAID leave as employee has exhausted their paid leave quota.\nSalary Deduction: PKR ${deduction.toLocaleString()} (PKR ${dailySalary.toLocaleString()} × ${leave.days} days)`;
      }
      alert(message);
      setLeaveRequests(leaveRequests.map(req => 
        req.id === id ? { ...req, status: 'approved' } : req
      ));
    }
  };

  const handleReject = (id: number) => {
    const reason = prompt('Please provide a reason for rejection:');
    if (reason) {
      setLeaveRequests(leaveRequests.map(req => 
        req.id === id ? { ...req, status: 'rejected' } : req
      ));
      alert('Leave request rejected.');
    }
  };

  const handleSaveSettings = () => {
    alert('Leave settings updated successfully!');
    setShowSettingsModal(false);
  };

  const columns = [
    { header: 'Employee', accessor: 'employee' },
    { header: 'Leave Type', accessor: 'type' },
    { header: 'Start Date', accessor: 'startDate' },
    { header: 'End Date', accessor: 'endDate' },
    {
      header: 'Days',
      accessor: 'days',
      cell: (value: number, row: any) => (
        <span className={!row.isPaid ? 'text-red-600' : 'text-gray-900'}>
          {value} {!row.isPaid && '(Unpaid)'}
        </span>
      )
    },
    {
      header: 'Leave Status',
      accessor: 'leaveStatus',
      cell: (_: any, row: any) => (
        <div className="flex flex-col gap-1">
          <Badge variant={row.isPaid ? 'success' : 'danger'}>
            {row.isPaid ? 'Paid' : 'Unpaid'}
          </Badge>
          {!row.isPaid && (
            <span className="text-xs text-red-600">Quota Exceeded</span>
          )}
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => {
        const variants: any = {
          pending: 'warning',
          approved: 'success',
          rejected: 'danger'
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      }
    },
    {
      header: 'Actions',
      accessor: 'actions',
      cell: (_: any, row: any) => (
        row.status === 'pending' ? (
          <div className="flex gap-2">
            <button 
              className="p-1 text-green-600 hover:bg-green-50 rounded"
              onClick={() => handleApprove(row.id)}
              title="Approve"
            >
              <CheckCircle className="w-5 h-5" />
            </button>
            <button 
              className="p-1 text-red-600 hover:bg-red-50 rounded"
              onClick={() => handleReject(row.id)}
              title="Reject"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>
        ) : <span className="text-gray-400">-</span>
      )
    }
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Leave Management</h1>
            <p className="text-gray-600">Approve or reject employee leave requests</p>
          </div>
          <Button variant="secondary" icon={Settings} onClick={() => setShowSettingsModal(true)}>
            Leave Settings
          </Button>
        </div>

        {/* Leave Policy Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm text-blue-900 mb-2">Leave Policy Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-blue-800">
            <div>
              <p className="font-semibold">Annual Leave: {leaveSettings.annualLeave} days/year (Paid)</p>
              <p className="text-blue-700">After {leaveSettings.annualLeave} days → Unpaid</p>
            </div>
            <div>
              <p className="font-semibold">Sick Leave: {leaveSettings.sickLeave} days/year (Paid)</p>
              <p className="text-blue-700">Requires medical certificate, after {leaveSettings.sickLeave} days → Unpaid</p>
            </div>
            <div>
              <p className="font-semibold">Casual Leave: {leaveSettings.casualLeave} days/year (Paid)</p>
              <p className="text-blue-700">After {leaveSettings.casualLeave} days → Unpaid</p>
            </div>
          </div>
          <p className="text-xs text-blue-800 mt-2">
            <strong>Unpaid Leave Deduction:</strong> Daily Salary (Monthly Salary ÷ 30) × Number of Unpaid Days
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Pending Requests</p>
            <p className="text-2xl text-orange-600">8</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Approved This Month</p>
            <p className="text-2xl text-green-600">45</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Rejected</p>
            <p className="text-2xl text-red-600">3</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">On Leave Today</p>
            <p className="text-2xl text-blue-600">16</p>
          </div>
        </div>

        {/* Leave Requests Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-gray-900">Leave Requests</h3>
              <div className="flex gap-2">
                <select className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg">
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
          <Table columns={columns} data={leaveRequests} />
        </div>

        {/* Leave Balance View */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Leave Balance Overview</h3>
          <p className="text-sm text-gray-600 mb-4">Quick view of department-wise leave balance</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Engineering</p>
              <p className="text-gray-900">Average 12 days remaining</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Marketing</p>
              <p className="text-gray-900">Average 14 days remaining</p>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Sales</p>
              <p className="text-gray-900">Average 10 days remaining</p>
            </div>
          </div>
        </div>

        {/* Leave Settings Modal */}
        <Modal isOpen={showSettingsModal} onClose={() => setShowSettingsModal(false)} title="Leave Policy Settings">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Annual Leave (days/year)</label>
              <input
                type="number"
                value={leaveSettings.annualLeave}
                onChange={(e) => setLeaveSettings({ ...leaveSettings, annualLeave: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Sick Leave (days/year)</label>
              <input
                type="number"
                value={leaveSettings.sickLeave}
                onChange={(e) => setLeaveSettings({ ...leaveSettings, sickLeave: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Casual Leave (days/year)</label>
              <input
                type="number"
                value={leaveSettings.casualLeave}
                onChange={(e) => setLeaveSettings({ ...leaveSettings, casualLeave: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800">
                Note: After exceeding the paid leave quota, all additional leaves will be marked as unpaid with salary deductions.
              </p>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowSettingsModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleSaveSettings}>Save Settings</Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}