import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Download, FileText, Filter } from 'lucide-react';
import { useState } from 'react';

const reportsData = [
  { id: 1, name: 'Monthly Payroll Report', description: 'Detailed payroll breakdown for the month', category: 'Payroll', lastGenerated: 'Dec 13, 2025' },
  { id: 2, name: 'Attendance Summary', description: 'Employee attendance for the current month', category: 'Attendance', lastGenerated: 'Dec 13, 2025' },
  { id: 3, name: 'Leave Balance Report', description: 'Leave balance for all employees', category: 'Leaves', lastGenerated: 'Dec 10, 2025' },
  { id: 4, name: 'Department-wise Headcount', description: 'Employee distribution by department', category: 'General', lastGenerated: 'Dec 1, 2025' },
  { id: 5, name: 'New Joiners Report', description: 'List of employees joined this month', category: 'General', lastGenerated: 'Dec 13, 2025' },
  { id: 6, name: 'Employee Tax Deductions', description: 'Tax deductions summary', category: 'Tax', lastGenerated: 'Dec 12, 2025' }
];

export default function HRReports() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState('12');
  const [selectedYear, setSelectedYear] = useState('2025');

  const handleDownloadPDF = (reportName: string) => {
    alert(`Downloading ${reportName} as PDF...\nIn a real application, this would generate and download a PDF report.`);
  };

  const handleDownloadExcel = (reportName: string) => {
    // Generate CSV data based on report type
    let csvContent = '';
    
    if (reportName.includes('Payroll')) {
      csvContent = [
        ['Monthly Payroll Report - December 2025'],
        [''],
        ['Employee ID', 'Employee Name', 'Department', 'Basic Salary', 'Allowances', 'Deductions', 'Net Salary'],
        ['EMP-001', 'John Smith', 'Engineering', '70,000', '15,000', '21,250', '63,750'],
        ['EMP-002', 'Sarah Johnson', 'Marketing', '65,000', '12,000', '18,500', '58,500'],
        ['EMP-003', 'Mike Wilson', 'Sales', '60,000', '10,000', '16,800', '53,200'],
        ['EMP-004', 'Emily Brown', 'HR', '55,000', '8,000', '14,200', '48,800'],
        [''],
        ['Total Payroll', '', '', '250,000', '45,000', '70,750', '224,250']
      ].map(row => row.join(',')).join('\n');
    } else if (reportName.includes('Attendance')) {
      csvContent = [
        ['Attendance Summary Report - December 2025'],
        [''],
        ['Employee ID', 'Employee Name', 'Present Days', 'Absent Days', 'Late Days', 'Leave Days', 'Total Working Days'],
        ['EMP-001', 'John Smith', '22', '0', '1', '1', '24'],
        ['EMP-002', 'Sarah Johnson', '23', '0', '0', '1', '24'],
        ['EMP-003', 'Mike Wilson', '21', '1', '2', '0', '24'],
        ['EMP-004', 'Emily Brown', '22', '1', '0', '1', '24'],
        ['EMP-005', 'David Lee', '24', '0', '0', '0', '24'],
      ].map(row => row.join(',')).join('\n');
    } else if (reportName.includes('Leave')) {
      csvContent = [
        ['Leave Balance Report - December 2025'],
        [''],
        ['Employee ID', 'Employee Name', 'Annual Leave', 'Sick Leave', 'Casual Leave', 'Used Leave', 'Remaining Leave'],
        ['EMP-001', 'John Smith', '12', '10', '5', '8', '19'],
        ['EMP-002', 'Sarah Johnson', '12', '10', '5', '6', '21'],
        ['EMP-003', 'Mike Wilson', '12', '10', '5', '4', '23'],
        ['EMP-004', 'Emily Brown', '12', '10', '5', '10', '17'],
      ].map(row => row.join(',')).join('\n');
    } else if (reportName.includes('Headcount')) {
      csvContent = [
        ['Department-wise Headcount Report - December 2025'],
        [''],
        ['Department', 'Total Employees', 'Permanent', 'Contract', 'Intern'],
        ['Engineering', '45', '40', '3', '2'],
        ['Marketing', '28', '25', '2', '1'],
        ['Sales', '52', '48', '3', '1'],
        ['HR', '12', '10', '2', '0'],
        ['Finance', '18', '16', '2', '0'],
        [''],
        ['Total', '155', '139', '12', '4']
      ].map(row => row.join(',')).join('\n');
    } else if (reportName.includes('Joiners')) {
      csvContent = [
        ['New Joiners Report - December 2025'],
        [''],
        ['Employee ID', 'Employee Name', 'Department', 'Position', 'Join Date', 'Salary'],
        ['EMP-050', 'Alex Turner', 'Engineering', 'Software Engineer', '2025-12-01', '70,000'],
        ['EMP-051', 'Lisa Wong', 'Marketing', 'Marketing Manager', '2025-12-05', '85,000'],
        ['EMP-052', 'Tom Hardy', 'Sales', 'Sales Executive', '2025-12-10', '55,000'],
      ].map(row => row.join(',')).join('\n');
    } else {
      csvContent = [
        ['Employee Tax Deductions Report - December 2025'],
        [''],
        ['Employee ID', 'Employee Name', 'Gross Salary', 'Income Tax', 'EOBI', 'Provident Fund', 'Total Deductions'],
        ['EMP-001', 'John Smith', '85,000', '12,750', '1,500', '7,000', '21,250'],
        ['EMP-002', 'Sarah Johnson', '77,000', '10,500', '1,500', '6,500', '18,500'],
        ['EMP-003', 'Mike Wilson', '70,000', '9,000', '1,500', '6,300', '16,800'],
      ].map(row => row.join(',')).join('\n');
    }
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName.toLowerCase().replace(/\s+/g, '-')}-${selectedMonth}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleGenerateCustomReport = () => {
    alert('Custom report builder would open here.\nYou could select fields, filters, and date ranges to create a custom report.');
  };

  const handleApplyFilters = () => {
    alert(`Filters applied:\nCategory: ${selectedCategory}\nMonth: ${selectedMonth}\nYear: ${selectedYear}`);
  };

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">HR Reports</h1>
          <p className="text-gray-600">Generate and export HR reports</p>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="payroll">Payroll</option>
              <option value="attendance">Attendance</option>
              <option value="leaves">Leaves</option>
              <option value="tax">Tax</option>
              <option value="general">General</option>
            </select>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Month</option>
              <option value="1">January</option>
              <option value="2">February</option>
              <option value="3">March</option>
              <option value="4">April</option>
              <option value="5">May</option>
              <option value="6">June</option>
              <option value="7">July</option>
              <option value="8">August</option>
              <option value="9">September</option>
              <option value="10">October</option>
              <option value="11">November</option>
              <option value="12">December</option>
            </select>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Select Year</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
            </select>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportsData.map((report) => (
            <div key={report.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:border-blue-300 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-gray-900 mb-1">{report.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="px-2 py-1 bg-gray-100 rounded">{report.category}</span>
                    <span>Last: {report.lastGenerated}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      icon={Download}
                      onClick={() => handleDownloadPDF(report.name)}
                    >
                      PDF
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      icon={Download}
                      onClick={() => handleDownloadExcel(report.name)}
                    >
                      Excel
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Report Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl text-blue-600 mb-1">24</p>
              <p className="text-sm text-gray-600">Reports Generated This Month</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl text-green-600 mb-1">156</p>
              <p className="text-sm text-gray-600">Total Downloads</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl text-purple-600 mb-1">6</p>
              <p className="text-sm text-gray-600">Scheduled Reports</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl text-orange-600 mb-1">12</p>
              <p className="text-sm text-gray-600">Custom Reports</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}