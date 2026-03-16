import { Layout } from '../../components/Layout';
import { KPICard } from '../../components/KPICard';
import { Calendar, FileText, DollarSign, Clock } from 'lucide-react';
import { Button } from '../../components/Button';
import { useState } from 'react';
import { Badge } from '../../components/Badge';
import { Modal } from '../../components/Modal';

export default function EmployeeSelfService() {
  const [activeTab, setActiveTab] = useState('attendance');
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [showApplyLeaveModal, setShowApplyLeaveModal] = useState(false);
  const [showPayslipModal, setShowPayslipModal] = useState(false);
  const [selectedPayslipMonth, setSelectedPayslipMonth] = useState('');
  const [correctionRequest, setCorrectionRequest] = useState({
    date: '',
    clockIn: '',
    clockOut: '',
    reason: ''
  });
  const [leaveRequest, setLeaveRequest] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'annual',
    reason: ''
  });

  const tabs = ['attendance', 'payslips', 'leaves', 'tax-deductions'];

  // Payslip data
  const payslipData = {
    employee: {
      name: 'John Smith',
      id: 'EMP-001',
      department: 'Engineering',
      designation: 'Software Engineer',
      bankAccount: '**** **** **** 1234'
    },
    earnings: [
      { label: 'Basic Salary', amount: 70000 },
      { label: 'Housing Allowance', amount: 10000 },
      { label: 'Transport Allowance', amount: 5000 }
    ],
    deductions: [
      { label: 'Provident Fund', amount: 7000 },
      { label: 'Income Tax', amount: 12750 },
      { label: 'EOBI', amount: 1500 }
    ]
  };

  const grossSalary = payslipData.earnings.reduce((sum, item) => sum + item.amount, 0);
  const totalDeductions = payslipData.deductions.reduce((sum, item) => sum + item.amount, 0);
  const netSalary = grossSalary - totalDeductions;

  const handleViewPayslip = (month: string) => {
    setSelectedPayslipMonth(month);
    setShowPayslipModal(true);
  };

  const handleRequestCorrection = () => {
    setShowCorrectionModal(true);
  };

  const handleSubmitCorrection = () => {
    if (!correctionRequest.date || !correctionRequest.reason) {
      alert('Please fill in all required fields');
      return;
    }
    alert(`Attendance correction request submitted!\n\nDate: ${correctionRequest.date}\nClock In: ${correctionRequest.clockIn}\nClock Out: ${correctionRequest.clockOut}\nReason: ${correctionRequest.reason}\n\nYour request will be reviewed by HR.`);
    setShowCorrectionModal(false);
    setCorrectionRequest({ date: '', clockIn: '', clockOut: '', reason: '' });
  };

  const handleApplyLeave = () => {
    setShowApplyLeaveModal(true);
  };

  const handleSubmitLeave = () => {
    if (!leaveRequest.startDate || !leaveRequest.endDate || !leaveRequest.reason) {
      alert('Please fill in all required fields');
      return;
    }
    
    const startDate = new Date(leaveRequest.startDate);
    const endDate = new Date(leaveRequest.endDate);
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    alert(
      `Leave request submitted successfully!\n\n` +
      `Leave Type: ${leaveRequest.leaveType.toUpperCase()}\n` +
      `Start Date: ${leaveRequest.startDate}\n` +
      `End Date: ${leaveRequest.endDate}\n` +
      `Total Days: ${days}\n` +
      `Reason: ${leaveRequest.reason}\n\n` +
      `Your request is pending approval from your manager.`
    );
    setShowApplyLeaveModal(false);
    setLeaveRequest({ startDate: '', endDate: '', leaveType: 'annual', reason: '' });
  };

  const handleDownloadTaxCertificate = () => {
    const csvContent = [
      ['HRMS Pro - Tax Certificate'],
      ['Employee Tax Deduction Certificate - 2025'],
      [''],
      ['Employee Details'],
      ['Employee Name', 'John Smith'],
      ['Employee ID', 'EMP-001'],
      ['Department', 'Engineering'],
      ['Designation', 'Software Engineer'],
      ['Tax Year', '2025'],
      [''],
      ['Tax Summary'],
      ['Gross Annual Salary', 'PKR 1,020,000'],
      ['Total Tax Deducted', 'PKR 153,000'],
      ['Monthly Tax Deduction', 'PKR 12,750'],
      ['EOBI Contribution', 'PKR 18,000'],
      ['Provident Fund', 'PKR 84,000'],
      [''],
      ['Monthly Breakdown'],
      ['Month', 'Gross Salary', 'Tax Deducted', 'Net Salary'],
      ['January', '85,000', '12,750', '63,750'],
      ['February', '85,000', '12,750', '63,750'],
      ['March', '85,000', '12,750', '63,750'],
      ['April', '85,000', '12,750', '63,750'],
      ['May', '85,000', '12,750', '63,750'],
      ['June', '85,000', '12,750', '63,750'],
      ['July', '85,000', '12,750', '63,750'],
      ['August', '85,000', '12,750', '63,750'],
      ['September', '85,000', '12,750', '63,750'],
      ['October', '85,000', '12,750', '63,750'],
      ['November', '85,000', '12,750', '63,750'],
      ['December', '85,000', '12,750', '63,750'],
      [''],
      ['This is a system-generated certificate for tax filing purposes.']
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tax-certificate-2025.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleDownloadPayslip = (month: string) => {
    const csvContent = [
      ['HRMS Pro - Payslip'],
      ['Salary Slip for ' + month],
      [''],
      ['Employee Details'],
      ['Employee Name', payslipData.employee.name],
      ['Employee ID', payslipData.employee.id],
      ['Department', payslipData.employee.department],
      ['Designation', payslipData.employee.designation],
      ['Payment Date', month.split(' ')[0] + ' 25, ' + month.split(' ')[1]],
      ['Bank Account', payslipData.employee.bankAccount],
      [''],
      ['Earnings', 'Amount (PKR)'],
      ...payslipData.earnings.map(e => [e.label, e.amount]),
      ['Gross Salary', grossSalary],
      [''],
      ['Deductions', 'Amount (PKR)'],
      ...payslipData.deductions.map(d => [d.label, d.amount]),
      ['Total Deductions', totalDeductions],
      [''],
      ['Net Salary', 'PKR ' + netSalary.toLocaleString()],
      [''],
      ['This is a system-generated payslip and does not require a signature.']
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payslip-${month.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <Layout userRole="employee">
      <div className="space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">Employee Self-Service Portal</h1>
          <p className="text-gray-600">Access your personal HR information</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard
            title="Leave Balance"
            value="10 days"
            icon={Calendar}
            color="blue"
          />
          <KPICard
            title="This Month Salary"
            value="PKR 63,750"
            icon={DollarSign}
            color="green"
          />
          <KPICard
            title="Attendance %"
            value="96%"
            icon={Clock}
            color="purple"
          />
          <KPICard
            title="Pending Requests"
            value="2"
            icon={FileText}
            color="orange"
          />
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-6">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 capitalize ${
                    activeTab === tab
                      ? 'border-b-2 border-blue-600 text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'attendance' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-gray-900">My Attendance</h3>
                  <Button variant="primary" size="sm" onClick={handleRequestCorrection}>Request Correction</Button>
                </div>
                <div className="space-y-2">
                  {[
                    { date: 'Dec 13, 2025', clockIn: '09:00 AM', clockOut: '06:00 PM', hours: '9h', status: 'present' },
                    { date: 'Dec 12, 2025', clockIn: '08:55 AM', clockOut: '06:05 PM', hours: '9h 10m', status: 'present' },
                    { date: 'Dec 11, 2025', clockIn: '09:10 AM', clockOut: '06:00 PM', hours: '8h 50m', status: 'late' },
                    { date: 'Dec 10, 2025', clockIn: '09:00 AM', clockOut: '06:00 PM', hours: '9h', status: 'present' }
                  ].map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">{record.date}</p>
                        <p className="text-xs text-gray-500">{record.clockIn} - {record.clockOut}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-600">{record.hours}</span>
                        <Badge variant={record.status === 'present' ? 'success' : 'warning'}>
                          {record.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'payslips' && (
              <div className="space-y-4">
                <h3 className="text-gray-900">My Payslips</h3>
                <div className="space-y-2">
                  {['December 2025', 'November 2025', 'October 2025', 'September 2025'].map((month) => (
                    <div key={month} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <span className="text-gray-900">{month}</span>
                      <Button variant="secondary" size="sm" onClick={() => handleViewPayslip(month)}>View Payslip</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'leaves' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-gray-900">My Leaves</h3>
                  <Button variant="primary" size="sm" onClick={handleApplyLeave}>Apply Leave</Button>
                </div>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl text-blue-600 mb-1">15</p>
                    <p className="text-sm text-gray-600">Total Annual Leaves</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl text-green-600 mb-1">10</p>
                    <p className="text-sm text-gray-600">Remaining</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-2xl text-orange-600 mb-1">5</p>
                    <p className="text-sm text-gray-600">Used</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-gray-700">Recent Requests</h4>
                  {[
                    { dates: 'Dec 20-24, 2025', days: 5, status: 'pending' },
                    { dates: 'Nov 15, 2025', days: 1, status: 'approved' }
                  ].map((leave, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div>
                        <p className="text-sm text-gray-900">{leave.dates}</p>
                        <p className="text-xs text-gray-500">{leave.days} day(s)</p>
                      </div>
                      <Badge variant={leave.status === 'approved' ? 'success' : 'warning'}>
                        {leave.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tax-deductions' && (
              <div className="space-y-4">
                <h3 className="text-gray-900">My Tax Deductions</h3>
                <div className="space-y-4">
                  <div className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Monthly Tax Deduction</span>
                      <span className="text-gray-900">PKR 12,750</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">YTD Tax Paid</span>
                      <span className="text-gray-900">PKR 153,000</span>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" onClick={handleDownloadTaxCertificate}>Download Tax Certificate</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Correction Modal */}
      <Modal
        isOpen={showCorrectionModal}
        onClose={() => setShowCorrectionModal(false)}
        title="Request Attendance Correction"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Date</label>
            <input
              type="date"
              value={correctionRequest.date}
              onChange={(e) => setCorrectionRequest({ ...correctionRequest, date: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Clock In</label>
            <input
              type="time"
              value={correctionRequest.clockIn}
              onChange={(e) => setCorrectionRequest({ ...correctionRequest, clockIn: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Clock Out</label>
            <input
              type="time"
              value={correctionRequest.clockOut}
              onChange={(e) => setCorrectionRequest({ ...correctionRequest, clockOut: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Reason</label>
            <input
              type="text"
              value={correctionRequest.reason}
              onChange={(e) => setCorrectionRequest({ ...correctionRequest, reason: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" size="sm" onClick={handleSubmitCorrection}>Submit</Button>
        </div>
      </Modal>

      {/* Apply Leave Modal */}
      <Modal
        isOpen={showApplyLeaveModal}
        onClose={() => setShowApplyLeaveModal(false)}
        title="Apply for Leave"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Start Date</label>
            <input
              type="date"
              value={leaveRequest.startDate}
              onChange={(e) => setLeaveRequest({ ...leaveRequest, startDate: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">End Date</label>
            <input
              type="date"
              value={leaveRequest.endDate}
              onChange={(e) => setLeaveRequest({ ...leaveRequest, endDate: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Leave Type</label>
            <select
              value={leaveRequest.leaveType}
              onChange={(e) => setLeaveRequest({ ...leaveRequest, leaveType: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="annual">Annual Leave</option>
              <option value="casual">Casual Leave</option>
              <option value="sick">Sick Leave</option>
            </select>
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-600">Reason</label>
            <input
              type="text"
              value={leaveRequest.reason}
              onChange={(e) => setLeaveRequest({ ...leaveRequest, reason: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" size="sm" onClick={handleSubmitLeave}>Submit</Button>
        </div>
      </Modal>

      {/* Payslip Modal */}
      <Modal
        isOpen={showPayslipModal}
        onClose={() => setShowPayslipModal(false)}
        title={`Payslip for ${selectedPayslipMonth}`}
      >
        <div className="space-y-6">
          {/* Company Header */}
          <div className="text-center border-b border-gray-200 pb-4">
            <h2 className="text-xl text-gray-900">HRMS Pro</h2>
            <p className="text-sm text-gray-600">Salary Slip for {selectedPayslipMonth}</p>
          </div>

          {/* Employee Details */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-gray-900 mb-3">Employee Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-600">Employee Name</p>
                <p className="text-gray-900">{payslipData.employee.name}</p>
              </div>
              <div>
                <p className="text-gray-600">Employee ID</p>
                <p className="text-gray-900">{payslipData.employee.id}</p>
              </div>
              <div>
                <p className="text-gray-600">Department</p>
                <p className="text-gray-900">{payslipData.employee.department}</p>
              </div>
              <div>
                <p className="text-gray-600">Designation</p>
                <p className="text-gray-900">{payslipData.employee.designation}</p>
              </div>
              <div>
                <p className="text-gray-600">Payment Date</p>
                <p className="text-gray-900">{selectedPayslipMonth.split(' ')[0]} 25, {selectedPayslipMonth.split(' ')[1]}</p>
              </div>
              <div>
                <p className="text-gray-600">Bank Account</p>
                <p className="text-gray-900">{payslipData.employee.bankAccount}</p>
              </div>
            </div>
          </div>

          {/* Earnings */}
          <div>
            <h3 className="text-gray-900 mb-3">Earnings</h3>
            <div className="space-y-2">
              {payslipData.earnings.map((earning, index) => (
                <div key={index} className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">{earning.label}</span>
                  <span className="text-gray-900">PKR {earning.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between py-2 bg-blue-50 px-3 rounded">
                <span className="text-gray-900">Gross Salary</span>
                <span className="text-gray-900">PKR {grossSalary.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Deductions */}
          <div>
            <h3 className="text-gray-900 mb-3">Deductions</h3>
            <div className="space-y-2">
              {payslipData.deductions.map((deduction, index) => (
                <div key={index} className="flex justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-700">{deduction.label}</span>
                  <span className="text-gray-900">PKR {deduction.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between py-2 bg-red-50 px-3 rounded">
                <span className="text-gray-900">Total Deductions</span>
                <span className="text-gray-900">PKR {totalDeductions.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Net Salary */}
          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="text-lg">Net Salary</span>
              <span className="text-2xl">PKR {netSalary.toLocaleString()}</span>
            </div>
          </div>

          {/* Note */}
          <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
            <p>This is a system-generated payslip and does not require a signature.</p>
          </div>

          {/* Download Button */}
          <div className="flex gap-3">
            <Button 
              variant="primary" 
              fullWidth
              onClick={() => {
                handleDownloadPayslip(selectedPayslipMonth);
                setShowPayslipModal(false);
              }}
            >
              Download PDF
            </Button>
            <Button 
              variant="secondary" 
              fullWidth
              onClick={() => setShowPayslipModal(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}