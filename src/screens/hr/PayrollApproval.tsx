import { Layout } from '../../components/Layout';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { CheckCircle, XCircle, Eye, Search } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { useNavigate } from 'react-router';

export default function PayrollApproval() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [rejectModal, setRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [payrollStatus, setPayrollStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const handleApprove = () => {
    setPayrollStatus('approved');
    setShowModal(false);
    alert('Payroll approved successfully! Payments will be processed on December 25, 2025.');
    // Navigate to payroll list or dashboard
    setTimeout(() => navigate('/hr/dashboard'), 1500);
  };

  const handleReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection.');
      return;
    }
    setPayrollStatus('rejected');
    setRejectModal(false);
    alert(`Payroll rejected. Reason: ${rejectionReason}`);
    setTimeout(() => navigate('/hr/dashboard'), 1500);
  };

  return (
    <Layout userRole="hr">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">Payroll Approval</h1>
          <p className="text-gray-600">Review and approve December 2025 payroll</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Total Employees</p>
            <p className="text-3xl text-blue-600 mb-2">234</p>
            <p className="text-xs text-gray-500">All departments</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Gross Payroll</p>
            <p className="text-3xl text-green-600 mb-2">PKR 19.8M</p>
            <p className="text-xs text-gray-500">Before deductions</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Net Payroll</p>
            <p className="text-3xl text-purple-600 mb-2">PKR 14.9M</p>
            <p className="text-xs text-gray-500">After tax & deductions</p>
          </div>
        </div>

        {/* Payroll Details */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Payroll Details</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Period</span>
              <span className="text-gray-900">December 1-31, 2025</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Payment Date</span>
              <span className="text-gray-900">December 25, 2025</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Status</span>
              <Badge variant={
                payrollStatus === 'approved' ? 'success' : 
                payrollStatus === 'rejected' ? 'danger' : 
                'warning'
              }>
                {payrollStatus === 'approved' ? 'Approved' : 
                 payrollStatus === 'rejected' ? 'Rejected' : 
                 'Pending Approval'}
              </Badge>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Submitted By</span>
              <span className="text-gray-900">HR Head</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Submitted On</span>
              <span className="text-gray-900">December 13, 2025 10:30 AM</span>
            </div>
          </div>
        </div>

        {/* Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Breakdown by Department</h2>
          <div className="space-y-3">
            {[
              { dept: 'Engineering', employees: 85, amount: 7225000 },
              { dept: 'Sales', employees: 45, amount: 2925000 },
              { dept: 'Marketing', employees: 32, amount: 2080000 },
              { dept: 'HR', employees: 28, amount: 1540000 },
              { dept: 'Finance', employees: 44, amount: 2860000 }
            ].map((item) => (
              <div key={item.dept} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                  <p className="text-gray-900">{item.dept}</p>
                  <p className="text-sm text-gray-500">{item.employees} employees</p>
                </div>
                <p className="text-gray-900">PKR {item.amount.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        {payrollStatus === 'pending' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Actions</h3>
            <div className="flex gap-4">
              <Button variant="secondary" icon={Eye} onClick={() => navigate('/hr/payroll/draft')}>
                View Full Details
              </Button>
              <Button variant="success" icon={CheckCircle} onClick={() => setShowModal(true)}>
                Approve Payroll
              </Button>
              <Button variant="danger" icon={XCircle} onClick={() => setRejectModal(true)}>
                Reject with Remarks
              </Button>
            </div>
          </div>
        )}

        {payrollStatus === 'approved' && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <p className="text-green-800">✓ Payroll has been approved. Payments will be processed on the scheduled date.</p>
          </div>
        )}

        {payrollStatus === 'rejected' && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <p className="text-red-800">✗ Payroll has been rejected. The HR team has been notified.</p>
          </div>
        )}

        {/* Approval Modal */}
        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Confirm Payroll Approval">
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to approve the payroll for December 2025? This will process payments for 234 employees totaling PKR 14.9M.
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                Once approved, payroll cannot be modified. Please ensure all details are correct.
              </p>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleApprove}>Confirm Approval</Button>
            </div>
          </div>
        </Modal>

        {/* Reject Modal */}
        <Modal isOpen={rejectModal} onClose={() => setRejectModal(false)} title="Reject Payroll">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Reason for Rejection *</label>
              <textarea
                rows={4}
                placeholder="Please provide a reason..."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setRejectModal(false)}>Cancel</Button>
              <Button variant="danger" onClick={handleReject}>Reject Payroll</Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}