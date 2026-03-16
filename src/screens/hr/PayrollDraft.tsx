import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { Calculator, Send, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const initialPayrollData = [
  { id: 1, employee: 'John Smith', basic: 70000, allowances: 15000, gross: 85000, deductions: 8500, tax: 12750, netPay: 63750, attendance: 24, overtime: 0 },
  { id: 2, employee: 'Sarah Johnson', basic: 60000, allowances: 15000, gross: 75000, deductions: 7500, tax: 11250, netPay: 56250, attendance: 22, overtime: 0 },
  { id: 3, employee: 'Mike Wilson', basic: 50000, allowances: 15000, gross: 65000, deductions: 6500, tax: 9750, netPay: 48750, attendance: 24, overtime: 5 },
  { id: 4, employee: 'Emily Brown', basic: 45000, allowances: 10000, gross: 55000, deductions: 5500, tax: 8250, netPay: 41250, attendance: 23, overtime: 0 },
  { id: 5, employee: 'David Lee', basic: 50000, allowances: 10000, gross: 60000, deductions: 6000, tax: 9000, netPay: 45000, attendance: 24, overtime: 3 }
];

export default function PayrollDraft() {
  const [payrollData, setPayrollData] = useState(initialPayrollData);
  const [showRecalculateModal, setShowRecalculateModal] = useState(false);
  const [recalculationSummary, setRecalculationSummary] = useState<any>(null);
  const [isRecalculating, setIsRecalculating] = useState(false);

  const calculatePayroll = (employee: any) => {
    const workingDays = 24; // Standard working days in month
    const attendanceRatio = employee.attendance / workingDays;
    
    // Calculate pro-rated basic salary based on attendance
    const adjustedBasic = Math.round(employee.basic * attendanceRatio);
    
    // Calculate overtime pay (1.5x hourly rate)
    const hourlyRate = employee.basic / (workingDays * 8); // 8 hours per day
    const overtimePay = Math.round(employee.overtime * hourlyRate * 1.5);
    
    // Calculate allowances (pro-rated based on attendance)
    const adjustedAllowances = Math.round(employee.allowances * attendanceRatio);
    
    // Gross Salary = Basic + Allowances + Overtime
    const gross = adjustedBasic + adjustedAllowances + overtimePay;
    
    // Calculate deductions (10% Provident Fund + 1500 EOBI)
    const providentFund = Math.round(gross * 0.10);
    const eobi = 1500;
    const deductions = providentFund + eobi;
    
    // Calculate income tax based on slabs
    let tax = 0;
    const annualSalary = gross * 12;
    
    if (annualSalary <= 600000) {
      tax = 0;
    } else if (annualSalary <= 1200000) {
      tax = Math.round(((annualSalary - 600000) * 0.05) / 12);
    } else if (annualSalary <= 2400000) {
      tax = Math.round((30000 + (annualSalary - 1200000) * 0.10) / 12);
    } else if (annualSalary <= 3600000) {
      tax = Math.round((150000 + (annualSalary - 2400000) * 0.15) / 12);
    } else if (annualSalary <= 6000000) {
      tax = Math.round((330000 + (annualSalary - 3600000) * 0.20) / 12);
    } else {
      tax = Math.round((810000 + (annualSalary - 6000000) * 0.25) / 12);
    }
    
    // Net Pay = Gross - Deductions - Tax
    const netPay = gross - deductions - tax;
    
    return {
      ...employee,
      basic: adjustedBasic,
      allowances: adjustedAllowances,
      gross,
      deductions,
      tax,
      netPay,
      overtimePay
    };
  };

  const handleRecalculate = () => {
    setIsRecalculating(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      const recalculatedData = payrollData.map(employee => calculatePayroll(employee));
      
      // Calculate differences
      const oldTotal = payrollData.reduce((sum, emp) => sum + emp.netPay, 0);
      const newTotal = recalculatedData.reduce((sum, emp) => sum + emp.netPay, 0);
      const difference = newTotal - oldTotal;
      
      const changes = recalculatedData.map((newEmp, index) => {
        const oldEmp = payrollData[index];
        return {
          employee: newEmp.employee,
          oldNetPay: oldEmp.netPay,
          newNetPay: newEmp.netPay,
          difference: newEmp.netPay - oldEmp.netPay,
          reason: []
        };
      }).map(change => {
        const reasons = [];
        const emp = recalculatedData.find(e => e.employee === change.employee);
        const oldEmp = payrollData.find(e => e.employee === change.employee);
        
        if (emp && oldEmp) {
          if (emp.attendance < 24) {
            reasons.push(`Attendance: ${emp.attendance}/24 days`);
          }
          if (emp.overtimePay && emp.overtimePay > 0) {
            reasons.push(`Overtime: ${emp.overtime} hours (+PKR ${emp.overtimePay.toLocaleString()})`);
          }
          if (emp.tax !== oldEmp.tax) {
            reasons.push(`Tax updated: PKR ${emp.tax.toLocaleString()}`);
          }
        }
        
        return { ...change, reason: reasons.length > 0 ? reasons : ['Standard calculation'] };
      });
      
      setRecalculationSummary({
        oldTotal,
        newTotal,
        difference,
        changes: changes.filter(c => c.difference !== 0),
        employeesAffected: changes.filter(c => c.difference !== 0).length
      });
      
      setPayrollData(recalculatedData);
      setIsRecalculating(false);
      setShowRecalculateModal(true);
    }, 1000);
  };

  const handleSubmitForApproval = () => {
    const confirmed = confirm(
      `Submit Payroll for Approval?\n\n` +
      `Total Employees: ${payrollData.length}\n` +
      `Net Payroll: PKR ${totals.netPay.toLocaleString()}\n\n` +
      `This will send the payroll to management for approval.`
    );
    
    if (confirmed) {
      alert(
        `Payroll submitted for approval!\n\n` +
        `Submission ID: PAY-${Date.now().toString().slice(-6)}\n` +
        `Date: ${new Date().toLocaleDateString()}\n` +
        `Total Amount: PKR ${totals.netPay.toLocaleString()}\n\n` +
        `Management has been notified.`
      );
    }
  };

  const columns = [
    { header: 'Employee', accessor: 'employee' },
    {
      header: 'Basic Salary',
      accessor: 'basic',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Allowances',
      accessor: 'allowances',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Gross Salary',
      accessor: 'gross',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Deductions',
      accessor: 'deductions',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Tax',
      accessor: 'tax',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Net Pay',
      accessor: 'netPay',
      cell: (value: number) => <span className="text-green-600">PKR {value.toLocaleString()}</span>
    }
  ];

  const totals = payrollData.reduce((acc, row) => ({
    gross: acc.gross + row.gross,
    deductions: acc.deductions + row.deductions,
    tax: acc.tax + row.tax,
    netPay: acc.netPay + row.netPay
  }), { gross: 0, deductions: 0, tax: 0, netPay: 0 });

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Payroll Draft</h1>
            <p className="text-gray-600">December 2025 Payroll</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={Calculator} onClick={handleRecalculate}>Recalculate</Button>
            <Button variant="primary" icon={Send} onClick={handleSubmitForApproval}>Submit for Approval</Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Employees</p>
            <p className="text-2xl text-blue-600">{payrollData.length}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Gross Payroll</p>
            <p className="text-2xl text-green-600">PKR {totals.gross.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Total Deductions</p>
            <p className="text-2xl text-orange-600">PKR {totals.deductions.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Net Payroll</p>
            <p className="text-2xl text-purple-600">PKR {totals.netPay.toLocaleString()}</p>
          </div>
        </div>

        {/* Payroll Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-gray-900">Salary Breakdown</h3>
          </div>
          <Table columns={columns} data={payrollData} />
          
          {/* Totals Row */}
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <div className="flex justify-end gap-12 text-sm">
              <div>
                <span className="text-gray-600">Total Gross: </span>
                <span className="text-gray-900">PKR {totals.gross.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Total Deductions: </span>
                <span className="text-gray-900">PKR {totals.deductions.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Total Tax: </span>
                <span className="text-gray-900">PKR {totals.tax.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-gray-600">Total Net Pay: </span>
                <span className="text-green-600">PKR {totals.netPay.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Payroll Notes</h3>
          <textarea
            rows={4}
            placeholder="Add any notes for this payroll period..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Recalculation Summary Modal */}
      {recalculationSummary && (
        <Modal
          isOpen={showRecalculateModal}
          onClose={() => setShowRecalculateModal(false)}
          title="Payroll Recalculation Summary"
        >
          <div className="space-y-6">
            {/* Summary Banner */}
            <div className={`rounded-lg p-4 ${
              recalculationSummary.difference >= 0 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-red-50 border border-red-200'
            }`}>
              <div className="flex items-center gap-3">
                <AlertCircle className={`w-5 h-5 ${
                  recalculationSummary.difference >= 0 ? 'text-green-600' : 'text-red-600'
                }`} />
                <div>
                  <p className="text-sm text-gray-900">
                    Recalculation completed successfully! {recalculationSummary.employeesAffected} employee(s) affected.
                  </p>
                </div>
              </div>
            </div>

            {/* Totals Comparison */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">Previous Total</p>
                <p className="text-xl text-gray-900">PKR {recalculationSummary.oldTotal.toLocaleString()}</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-1">New Total</p>
                <p className="text-xl text-blue-900">PKR {recalculationSummary.newTotal.toLocaleString()}</p>
              </div>
              <div className={`rounded-lg p-4 text-center ${
                recalculationSummary.difference >= 0 
                  ? 'bg-green-50' 
                  : 'bg-red-50'
              }`}>
                <p className="text-sm text-gray-600 mb-1">Difference</p>
                <p className={`text-xl ${
                  recalculationSummary.difference >= 0 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {recalculationSummary.difference >= 0 ? '+' : ''}PKR {recalculationSummary.difference.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Changes Details */}
            {recalculationSummary.changes.length > 0 ? (
              <div>
                <h4 className="text-gray-900 mb-3">Detailed Changes</h4>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {recalculationSummary.changes.map((change: any, index: number) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-gray-900">{change.employee}</p>
                        <span className={`px-3 py-1 rounded text-sm ${
                          change.difference >= 0 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {change.difference >= 0 ? '+' : ''}PKR {change.difference.toLocaleString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                        <div>
                          <p className="text-gray-600">Previous Net Pay</p>
                          <p className="text-gray-900">PKR {change.oldNetPay.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">New Net Pay</p>
                          <p className="text-gray-900">PKR {change.newNetPay.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-sm">
                        <p className="text-gray-600 mb-1">Reasons:</p>
                        <ul className="list-disc list-inside text-gray-700 space-y-1">
                          {change.reason.map((r: string, i: number) => (
                            <li key={i}>{r}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">No changes detected. All calculations are up to date.</p>
              </div>
            )}

            {/* Recalculation Details */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-blue-900 mb-2">What was recalculated?</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>✓ Attendance-based salary adjustments (pro-rated for absent days)</li>
                <li>✓ Overtime payments (1.5x hourly rate)</li>
                <li>✓ Tax calculations based on updated income tax slabs</li>
                <li>✓ Provident Fund deductions (10% of gross salary)</li>
                <li>✓ EOBI contributions (PKR 1,500 per employee)</li>
              </ul>
            </div>

            {/* Close Button */}
            <div className="flex justify-end">
              <Button 
                variant="primary" 
                onClick={() => setShowRecalculateModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}