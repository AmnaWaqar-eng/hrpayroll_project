import { useState } from 'react';
import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Download, Filter } from 'lucide-react';
import { payrollRecords2024, employees } from '../../data/mockData';

export default function PayrollTaxManagement() {
  const [selectedMonth, setSelectedMonth] = useState('December');
  const [selectedEmployee, setSelectedEmployee] = useState('all');

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];

  const filteredRecords = payrollRecords2024.filter(record => {
    const monthMatch = record.month === selectedMonth;
    const employeeMatch = selectedEmployee === 'all' || record.employeeId === selectedEmployee;
    return monthMatch && employeeMatch;
  });

  const totalTax = filteredRecords.reduce((sum, record) => sum + record.incomeTax, 0);
  const totalEOBI = filteredRecords.reduce((sum, record) => sum + record.eobi, 0);
  const totalDeductions = filteredRecords.reduce((sum, record) => 
    sum + record.incomeTax + record.eobi + record.otherDeductions, 0
  );

  const handleExport = () => {
    const csvContent = [
      ['Employee ID', 'Employee Name', 'Month', 'Year', 'Basic Salary', 'Allowances', 'Gross Salary', 'Income Tax', 'EOBI', 'Other Deductions', 'Net Salary', 'Status'].join(','),
      ...filteredRecords.map(record => 
        [record.employeeId, record.employeeName, record.month, record.year, 
         record.basicSalary, record.allowances, record.grossSalary, 
         record.incomeTax, record.eobi, record.otherDeductions, 
         record.netSalary, record.status].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `payroll-tax-${selectedMonth}-2024.csv`;
    a.click();
  };

  const columns = [
    { header: 'Employee ID', accessor: 'employeeId' },
    { header: 'Employee Name', accessor: 'employeeName' },
    { 
      header: 'Gross Salary', 
      accessor: 'grossSalary',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Income Tax', 
      accessor: 'incomeTax',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'EOBI', 
      accessor: 'eobi',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Other Deductions', 
      accessor: 'otherDeductions',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Net Salary', 
      accessor: 'netSalary',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => (
        <Badge variant={value === 'paid' ? 'success' : value === 'approved' ? 'info' : 'default'}>
          {value.toUpperCase()}
        </Badge>
      )
    }
  ];

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Payroll Tax Management</h1>
            <p className="text-gray-600">Manage and review payroll tax deductions</p>
          </div>
          <Button
            variant="secondary"
            icon={Download}
            onClick={handleExport}
          >
            Export Report
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Total Income Tax</p>
            <p className="text-gray-900">PKR {totalTax.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Total EOBI</p>
            <p className="text-gray-900">PKR {totalEOBI.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 mb-1">Total Deductions</p>
            <p className="text-gray-900">PKR {totalDeductions.toLocaleString()}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <h3 className="text-gray-900">Filters</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Month</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                {months.map(month => (
                  <option key={month} value={month}>{month} 2024</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Employee</label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
              >
                <option value="all">All Employees</option>
                {employees.map(emp => (
                  <option key={emp.employeeId} value={emp.employeeId}>
                    {emp.name} ({emp.employeeId})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Payroll Tax Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">
            Payroll Tax Records - {selectedMonth} 2024
          </h3>
          <Table 
            columns={columns} 
            data={filteredRecords}
          />
        </div>

        {/* Tax Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Tax Breakdown by Employee</h3>
          <div className="space-y-3">
            {filteredRecords.map((record, index) => {
              const totalTaxForEmployee = record.incomeTax + record.eobi + record.otherDeductions;
              const taxPercentage = ((totalTaxForEmployee / record.grossSalary) * 100).toFixed(2);
              
              return (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="text-gray-900">{record.employeeName}</p>
                    <p className="text-sm text-gray-500">
                      Tax: PKR {totalTaxForEmployee.toLocaleString()} ({taxPercentage}% of gross)
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Gross: PKR {record.grossSalary.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Net: PKR {record.netSalary.toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
