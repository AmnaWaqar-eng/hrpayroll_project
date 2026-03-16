import { Layout } from '../../components/Layout';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Mail, Phone, MapPin, Calendar, DollarSign, Edit, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';

export default function EmployeeProfile() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedMonth, setSelectedMonth] = useState('2025-01'); // For attendance view
  const [selectedYear, setSelectedYear] = useState('2025'); // For yearly view

  const tabs = ['profile', 'attendance', 'leaves', 'payroll', 'taxes'];

  // Mock attendance data for December 2025
  const monthlyAttendance = [
    { date: '2025-01-01', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: '2025-01-02', status: 'present', checkIn: '08:55 AM', checkOut: '06:10 PM', hours: 9.25 },
    { date: '2025-01-03', status: 'present', checkIn: '09:10 AM', checkOut: '06:00 PM', hours: 8.83 },
    { date: '2025-01-04', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-05', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-06', status: 'present', checkIn: '09:00 AM', checkOut: '06:15 PM', hours: 9.25 },
    { date: '2025-01-07', status: 'present', checkIn: '08:50 AM', checkOut: '06:00 PM', hours: 9.17 },
    { date: '2025-01-08', status: 'leave', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-09', status: 'present', checkIn: '09:05 AM', checkOut: '06:00 PM', hours: 8.92 },
    { date: '2025-01-10', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: '2025-01-11', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-12', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-13', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
    { date: '2025-01-14', status: 'present', checkIn: '09:15 AM', checkOut: '06:00 PM', hours: 8.75 },
    { date: '2025-01-15', status: 'present', checkIn: '09:00 AM', checkOut: '06:30 PM', hours: 9.5 },
    { date: '2025-01-16', status: 'present', checkIn: '08:55 AM', checkOut: '06:00 PM', hours: 9.08 },
    { date: '2025-01-17', status: 'absent', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-18', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-19', status: 'weekend', checkIn: '-', checkOut: '-', hours: 0 },
    { date: '2025-01-20', status: 'present', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: 9 },
  ];

  // Yearly attendance summary
  const yearlyAttendance = [
    { month: 'January', present: 20, absent: 1, leave: 1, late: 2, totalDays: 22 },
    { month: 'February', present: 19, absent: 0, leave: 1, late: 1, totalDays: 20 },
    { month: 'March', present: 21, absent: 1, leave: 1, late: 0, totalDays: 23 },
    { month: 'April', present: 20, absent: 0, leave: 2, late: 1, totalDays: 22 },
    { month: 'May', present: 22, absent: 0, leave: 1, late: 0, totalDays: 23 },
    { month: 'June', present: 20, absent: 1, leave: 1, late: 2, totalDays: 22 },
    { month: 'July', present: 21, absent: 0, leave: 2, late: 1, totalDays: 23 },
    { month: 'August', present: 22, absent: 0, leave: 1, late: 0, totalDays: 23 },
    { month: 'September', present: 20, absent: 1, leave: 1, late: 1, totalDays: 22 },
    { month: 'October', present: 21, absent: 0, leave: 2, late: 0, totalDays: 23 },
    { month: 'November', present: 20, absent: 0, leave: 2, late: 1, totalDays: 22 },
    { month: 'December', present: 19, absent: 1, leave: 2, late: 2, totalDays: 22 },
  ];

  // Leave history data
  const leaveHistory = [
    { id: 1, type: 'Annual Leave', startDate: '2025-01-08', endDate: '2025-01-08', days: 1, status: 'approved', isPaid: true },
    { id: 2, type: 'Sick Leave', startDate: '2024-12-15', endDate: '2024-12-16', days: 2, status: 'approved', isPaid: true },
    { id: 3, type: 'Casual Leave', startDate: '2024-11-20', endDate: '2024-11-21', days: 2, status: 'approved', isPaid: true },
    { id: 4, type: 'Annual Leave', startDate: '2024-10-10', endDate: '2024-10-12', days: 3, status: 'approved', isPaid: true },
    { id: 5, type: 'Sick Leave', startDate: '2024-09-05', endDate: '2024-09-05', days: 1, status: 'approved', isPaid: true },
  ];

  // Payroll history
  const payrollHistory = [
    { month: 'December 2024', basicSalary: 70000, allowances: 15000, grossSalary: 85000, deductions: 21250, netSalary: 63750, status: 'paid' },
    { month: 'November 2024', basicSalary: 70000, allowances: 15000, grossSalary: 85000, deductions: 21250, netSalary: 63750, status: 'paid' },
    { month: 'October 2024', basicSalary: 70000, allowances: 15000, grossSalary: 85000, deductions: 21250, netSalary: 63750, status: 'paid' },
    { month: 'September 2024', basicSalary: 70000, allowances: 15000, grossSalary: 85000, deductions: 21250, netSalary: 63750, status: 'paid' },
    { month: 'August 2024', basicSalary: 70000, allowances: 15000, grossSalary: 85000, deductions: 21250, netSalary: 63750, status: 'paid' },
  ];

  // Tax history
  const taxHistory = [
    { month: 'December 2024', grossIncome: 85000, taxableIncome: 75000, incomeTax: 12750, eobi: 1500, totalTax: 14250 },
    { month: 'November 2024', grossIncome: 85000, taxableIncome: 75000, incomeTax: 12750, eobi: 1500, totalTax: 14250 },
    { month: 'October 2024', grossIncome: 85000, taxableIncome: 75000, incomeTax: 12750, eobi: 1500, totalTax: 14250 },
    { month: 'September 2024', grossIncome: 85000, taxableIncome: 75000, incomeTax: 12750, eobi: 1500, totalTax: 14250 },
    { month: 'August 2024', grossIncome: 85000, taxableIncome: 75000, incomeTax: 12750, eobi: 1500, totalTax: 14250 },
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex gap-6">
              <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-3xl">
                JS
              </div>
              <div>
                <h1 className="text-gray-900 mb-1">John Smith</h1>
                <p className="text-gray-600 mb-2">Software Engineer</p>
                <Badge variant="success">Active</Badge>
              </div>
            </div>
            <Button variant="secondary" icon={Edit} onClick={() => navigate(`/hr/employees/edit/${id}`)}>
              Edit Profile
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm text-gray-900">john.smith@company.com</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm text-gray-900">+92 300 1234567</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Joining Date</p>
                <p className="text-sm text-gray-900">Jan 15, 2023</p>
              </div>
            </div>
          </div>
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
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-gray-900 mb-4">Personal Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Employee ID</p>
                      <p className="text-gray-900">EMP-001</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Department</p>
                      <p className="text-gray-900">Engineering</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Employment Type</p>
                      <p className="text-gray-900">Full Time</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Manager</p>
                      <p className="text-gray-900">Sarah Johnson</p>
                    </div>
                  </div>
                </div>

                {/* Salary & Designation Details */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-gray-900 mb-4">Salary & Designation Details</h3>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                      <p className="text-sm text-blue-900">
                        <strong>Compensation Source:</strong> Based on designation - Software Engineer (Senior)
                      </p>
                    </div>
                    <p className="text-xs text-blue-700 ml-7">
                      Salary structure is automatically set according to the designation's compensation structure
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Designation</p>
                      <p className="text-gray-900">Software Engineer</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Pay Grade</p>
                      <p className="text-gray-900">Senior</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Base Salary</p>
                      <p className="text-gray-900">PKR 150,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">House Allowance</p>
                      <p className="text-gray-900">PKR 30,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Transport Allowance</p>
                      <p className="text-gray-900">PKR 15,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Medical Allowance</p>
                      <p className="text-gray-900">PKR 10,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Bonus Eligibility</p>
                      <p className="text-gray-900">20% Performance Bonus</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Leave Entitlement</p>
                      <p className="text-gray-900">22 days/year</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Overtime Eligible</p>
                      <p className="text-gray-900">Yes (1.5x rate)</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Effective Date</p>
                      <p className="text-gray-900">Jan 1, 2024</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-gray-900">Attendance Records</h3>
                    <div className="flex gap-2">
                      <input
                        type="month"
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg"
                      />
                      <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg"
                      >
                        <option value="2025">2025</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                      </select>
                    </div>
                  </div>

                  {/* Monthly Attendance Grid */}
                  <div className="mb-6">
                    <h4 className="text-sm text-gray-700 mb-3">Monthly Attendance - January 2025</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-gray-600">Date</th>
                            <th className="px-4 py-2 text-left text-gray-600">Status</th>
                            <th className="px-4 py-2 text-left text-gray-600">Check In</th>
                            <th className="px-4 py-2 text-left text-gray-600">Check Out</th>
                            <th className="px-4 py-2 text-left text-gray-600">Hours</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {monthlyAttendance.map((record) => (
                            <tr key={record.date} className="hover:bg-gray-50">
                              <td className="px-4 py-2 text-gray-900">{new Date(record.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                              <td className="px-4 py-2">
                                {record.status === 'present' && <Badge variant="success">Present</Badge>}
                                {record.status === 'absent' && <Badge variant="danger">Absent</Badge>}
                                {record.status === 'leave' && <Badge variant="warning">On Leave</Badge>}
                                {record.status === 'weekend' && <Badge variant="default">Weekend</Badge>}
                              </td>
                              <td className="px-4 py-2 text-gray-900">{record.checkIn}</td>
                              <td className="px-4 py-2 text-gray-900">{record.checkOut}</td>
                              <td className="px-4 py-2 text-gray-900">{record.hours > 0 ? `${record.hours.toFixed(2)}h` : '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Yearly Attendance Summary */}
                  <div>
                    <h4 className="text-sm text-gray-700 mb-3">Yearly Attendance Summary - 2025</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-gray-600">Month</th>
                            <th className="px-4 py-2 text-center text-gray-600">Present</th>
                            <th className="px-4 py-2 text-center text-gray-600">Absent</th>
                            <th className="px-4 py-2 text-center text-gray-600">Leave</th>
                            <th className="px-4 py-2 text-center text-gray-600">Late</th>
                            <th className="px-4 py-2 text-center text-gray-600">Total Days</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {yearlyAttendance.map((record) => (
                            <tr key={record.month} className="hover:bg-gray-50">
                              <td className="px-4 py-2 text-gray-900">{record.month}</td>
                              <td className="px-4 py-2 text-center text-green-600">{record.present}</td>
                              <td className="px-4 py-2 text-center text-red-600">{record.absent}</td>
                              <td className="px-4 py-2 text-center text-orange-600">{record.leave}</td>
                              <td className="px-4 py-2 text-center text-yellow-600">{record.late}</td>
                              <td className="px-4 py-2 text-center text-gray-900">{record.totalDays}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'leaves' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-gray-900 mb-4">Leave Balance</h3>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl text-blue-600 mb-1">20</p>
                      <p className="text-sm text-gray-600">Total Annual Leaves</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl text-green-600 mb-1">11</p>
                      <p className="text-sm text-gray-600">Remaining</p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <p className="text-2xl text-orange-600 mb-1">9</p>
                      <p className="text-sm text-gray-600">Used</p>
                    </div>
                  </div>

                  {/* Leave Policy Info */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h4 className="text-sm text-blue-900 mb-2">Leave Policy</h4>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>• Annual Leaves: 20 days (paid)</li>
                      <li>• Sick Leaves: 10 days (paid with medical certificate)</li>
                      <li>• Casual Leaves: 5 days (paid)</li>
                      <li>• After exhausting paid leaves, leaves will be marked as unpaid with salary deduction</li>
                      <li>• Unpaid leave deduction: Daily salary × number of unpaid leave days</li>
                    </ul>
                  </div>

                  {/* Leave History */}
                  <h4 className="text-sm text-gray-700 mb-3">Leave History</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-gray-600">Leave Type</th>
                          <th className="px-4 py-2 text-left text-gray-600">Start Date</th>
                          <th className="px-4 py-2 text-left text-gray-600">End Date</th>
                          <th className="px-4 py-2 text-center text-gray-600">Days</th>
                          <th className="px-4 py-2 text-center text-gray-600">Paid/Unpaid</th>
                          <th className="px-4 py-2 text-center text-gray-600">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {leaveHistory.map((leave) => (
                          <tr key={leave.id} className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-gray-900">{leave.type}</td>
                            <td className="px-4 py-2 text-gray-900">{new Date(leave.startDate).toLocaleDateString()}</td>
                            <td className="px-4 py-2 text-gray-900">{new Date(leave.endDate).toLocaleDateString()}</td>
                            <td className="px-4 py-2 text-center text-gray-900">{leave.days}</td>
                            <td className="px-4 py-2 text-center">
                              {leave.isPaid ? (
                                <Badge variant="success">Paid</Badge>
                              ) : (
                                <Badge variant="danger">Unpaid</Badge>
                              )}
                            </td>
                            <td className="px-4 py-2 text-center">
                              <Badge variant="success">{leave.status}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payroll' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-gray-900 mb-4">Current Salary Structure</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Basic Salary</p>
                      <p className="text-gray-900">PKR 70,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Housing Allowance</p>
                      <p className="text-gray-900">PKR 10,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Transport Allowance</p>
                      <p className="text-gray-900">PKR 5,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Gross Salary</p>
                      <p className="text-gray-900">PKR 85,000</p>
                    </div>
                  </div>

                  {/* Payroll History */}
                  <h4 className="text-sm text-gray-700 mb-3">Payroll History</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-gray-600">Month</th>
                          <th className="px-4 py-2 text-right text-gray-600">Basic</th>
                          <th className="px-4 py-2 text-right text-gray-600">Allowances</th>
                          <th className="px-4 py-2 text-right text-gray-600">Gross</th>
                          <th className="px-4 py-2 text-right text-gray-600">Deductions</th>
                          <th className="px-4 py-2 text-right text-gray-600">Net Salary</th>
                          <th className="px-4 py-2 text-center text-gray-600">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {payrollHistory.map((payroll, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-gray-900">{payroll.month}</td>
                            <td className="px-4 py-2 text-right text-gray-900">PKR {payroll.basicSalary.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-gray-900">PKR {payroll.allowances.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-gray-900">PKR {payroll.grossSalary.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-red-600">PKR {payroll.deductions.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-green-600">PKR {payroll.netSalary.toLocaleString()}</td>
                            <td className="px-4 py-2 text-center">
                              <Badge variant="success">{payroll.status}</Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'taxes' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-gray-900 mb-4">Tax Information</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Tax Year</p>
                      <p className="text-gray-900">2024</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Annual Income</p>
                      <p className="text-gray-900">PKR 1,020,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Total Tax Deducted</p>
                      <p className="text-gray-900">PKR 153,000</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">EOBI Contribution</p>
                      <p className="text-gray-900">PKR 18,000</p>
                    </div>
                  </div>

                  {/* Tax History */}
                  <h4 className="text-sm text-gray-700 mb-3">Monthly Tax Deduction History</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-2 text-left text-gray-600">Month</th>
                          <th className="px-4 py-2 text-right text-gray-600">Gross Income</th>
                          <th className="px-4 py-2 text-right text-gray-600">Taxable Income</th>
                          <th className="px-4 py-2 text-right text-gray-600">Income Tax</th>
                          <th className="px-4 py-2 text-right text-gray-600">EOBI</th>
                          <th className="px-4 py-2 text-right text-gray-600">Total Tax</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {taxHistory.map((tax, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-2 text-gray-900">{tax.month}</td>
                            <td className="px-4 py-2 text-right text-gray-900">PKR {tax.grossIncome.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-gray-900">PKR {tax.taxableIncome.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-orange-600">PKR {tax.incomeTax.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-blue-600">PKR {tax.eobi.toLocaleString()}</td>
                            <td className="px-4 py-2 text-right text-red-600">PKR {tax.totalTax.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}