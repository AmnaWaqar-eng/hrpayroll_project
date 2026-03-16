import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Download, Mail, Printer } from 'lucide-react';
import { useState } from 'react';

export default function PayslipViewer() {
  const [selectedEmployee, setSelectedEmployee] = useState('1');
  const [selectedMonth, setSelectedMonth] = useState('2025-12');

  const handleDownload = () => {
    const employeeName = selectedEmployee === '1' ? 'John Smith' : 
                        selectedEmployee === '2' ? 'Sarah Johnson' : 'Mike Wilson';
    const month = new Date(selectedMonth + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const csvContent = [
      ['HRMS Pro - Payslip'],
      ['Salary Slip for ' + month],
      [''],
      ['Employee Details'],
      ['Employee Name', employeeName],
      ['Employee ID', 'EMP-00' + selectedEmployee],
      ['Department', 'Engineering'],
      ['Designation', 'Software Engineer'],
      ['Payment Date', 'December 25, 2025'],
      ['Bank Account', '**** **** **** 1234'],
      [''],
      ['Earnings', 'Amount (PKR)'],
      ['Basic Salary', '70,000'],
      ['Housing Allowance', '10,000'],
      ['Transport Allowance', '5,000'],
      ['Gross Salary', '85,000'],
      [''],
      ['Deductions', 'Amount (PKR)'],
      ['Provident Fund', '7,000'],
      ['Income Tax', '12,750'],
      ['EOBI', '1,500'],
      ['Total Deductions', '21,250'],
      [''],
      ['Net Salary', 'PKR 63,750'],
      [''],
      ['This is a system-generated payslip and does not require a signature.']
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payslip-${employeeName.toLowerCase().replace(/\s+/g, '-')}-${selectedMonth}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
    alert('Print dialog opened. The payslip will be printed.');
  };

  const handleEmail = () => {
    const employeeName = selectedEmployee === '1' ? 'John Smith' : 
                        selectedEmployee === '2' ? 'Sarah Johnson' : 'Mike Wilson';
    const month = new Date(selectedMonth + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const confirmed = confirm(`Send payslip for ${month} to ${employeeName}'s email?`);
    if (confirmed) {
      alert(`Payslip has been sent to ${employeeName}'s registered email address.`);
    }
  };

  return (
    <Layout userRole="hr">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Payslip Viewer</h1>
            <p className="text-gray-600">View and download payslips</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={Mail} onClick={handleEmail}>Email Payslip</Button>
            <Button variant="secondary" icon={Printer} onClick={handlePrint}>Print</Button>
            <Button variant="primary" icon={Download} onClick={handleDownload}>Download PDF</Button>
          </div>
        </div>

        {/* Payslip Selection */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Employee</label>
              <select 
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="1">John Smith</option>
                <option value="2">Sarah Johnson</option>
                <option value="3">Mike Wilson</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Month</label>
              <select 
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="2025-12">December 2025</option>
                <option value="2025-11">November 2025</option>
                <option value="2025-10">October 2025</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payslip Preview */}
        <div className="bg-white rounded-lg border-2 border-gray-300 p-8">
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b-2 border-gray-300">
            <h2 className="text-2xl mb-2">HRMS Pro</h2>
            <p className="text-gray-600">Salary Slip for December 2025</p>
          </div>

          {/* Employee Details */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-600">Employee Name</p>
              <p className="text-gray-900">John Smith</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Employee ID</p>
              <p className="text-gray-900">EMP-001</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Department</p>
              <p className="text-gray-900">Engineering</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Designation</p>
              <p className="text-gray-900">Software Engineer</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Payment Date</p>
              <p className="text-gray-900">December 25, 2025</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Bank Account</p>
              <p className="text-gray-900">**** **** **** 1234</p>
            </div>
          </div>

          {/* Earnings & Deductions */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-gray-900 mb-4 pb-2 border-b border-gray-300">Earnings</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Basic Salary</span>
                  <span className="text-gray-900">PKR 70,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Housing Allowance</span>
                  <span className="text-gray-900">PKR 10,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Transport Allowance</span>
                  <span className="text-gray-900">PKR 5,000</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-300">
                  <span className="text-gray-900">Gross Salary</span>
                  <span className="text-gray-900">PKR 85,000</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-gray-900 mb-4 pb-2 border-b border-gray-300">Deductions</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Provident Fund</span>
                  <span className="text-gray-900">PKR 7,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Income Tax</span>
                  <span className="text-gray-900">PKR 12,750</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">EOBI</span>
                  <span className="text-gray-900">PKR 1,500</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gray-300">
                  <span className="text-gray-900">Total Deductions</span>
                  <span className="text-gray-900">PKR 21,250</span>
                </div>
              </div>
            </div>
          </div>

          {/* Net Salary */}
          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center">
              <span className="text-xl text-gray-900">Net Salary</span>
              <span className="text-2xl text-blue-600">PKR 63,750</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-gray-500 pt-6 border-t border-gray-300">
            <p>This is a system-generated payslip and does not require a signature.</p>
            <p className="mt-2">For any queries, please contact HR Department</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}