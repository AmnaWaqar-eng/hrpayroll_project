import { useState } from 'react';
import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Download, FileText, CheckCircle, AlertTriangle, Calendar } from 'lucide-react';
import { calculateAnnualTaxSummary, payrollRecords2024, salesTaxRecords2024 } from '../../data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function AnnualTaxReturn() {
  const [year] = useState(2024);
  const annualSummary = calculateAnnualTaxSummary();

  const taxDistribution = [
    { name: 'Payroll Tax', value: annualSummary.totalPayrollTax, color: '#3B82F6' },
    { name: 'Sales Tax', value: annualSummary.totalSalesTax, color: '#10B981' },
    { name: 'EOBI', value: annualSummary.totalEOBI, color: '#F59E0B' }
  ];

  // Calculate quarterly data
  const quarters = [
    { name: 'Q1 2024', months: ['January', 'February', 'March'] },
    { name: 'Q2 2024', months: ['April', 'May', 'June'] },
    { name: 'Q3 2024', months: ['July', 'August', 'September'] },
    { name: 'Q4 2024', months: ['October', 'November', 'December'] }
  ];

  const quarterlyData = quarters.map(quarter => {
    const payrollData = payrollRecords2024.filter(r => quarter.months.includes(r.month));
    const salesData = salesTaxRecords2024.filter(r => quarter.months.includes(r.month));
    
    return {
      quarter: quarter.name,
      payrollTax: payrollData.reduce((sum, r) => sum + r.incomeTax, 0),
      salesTax: salesData.reduce((sum, r) => sum + r.totalTaxCollected, 0),
      eobi: payrollData.reduce((sum, r) => sum + r.eobi, 0),
      total: payrollData.reduce((sum, r) => sum + r.incomeTax + r.eobi, 0) +
             salesData.reduce((sum, r) => sum + r.totalTaxCollected, 0)
    };
  });

  const handleGeneratePDF = () => {
    const confirmed = confirm('Generate Annual Tax Return PDF for 2024?\nThis will create a comprehensive PDF document with all tax details.');
    if (confirmed) {
      alert('Generating Annual Tax Return PDF for 2024...\nPDF will be downloaded shortly.');
    }
  };

  const handleExportData = () => {
    const csvContent = [
      ['Annual Tax Return - 2024'],
      [''],
      ['Summary'],
      ['Total Payroll Tax', annualSummary.totalPayrollTax],
      ['Total Sales Tax', annualSummary.totalSalesTax],
      ['Total EOBI', annualSummary.totalEOBI],
      ['Total Tax Collected', annualSummary.totalTaxCollected],
      [''],
      ['Quarterly Breakdown'],
      ['Quarter', 'Payroll Tax', 'Sales Tax', 'EOBI', 'Total'],
      ...quarterlyData.map(q => [q.quarter, q.payrollTax, q.salesTax, q.eobi, q.total])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `annual-tax-return-${year}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleFileFBR = () => {
    const confirmed = confirm(
      'File Annual Tax Return with FBR?\n\n' +
      'Summary:\n' +
      `Total Tax: PKR ${annualSummary.totalTaxCollected.toLocaleString()}\n` +
      `Compliance Rate: 100%\n\n` +
      'This action will submit your annual tax return to the Federal Board of Revenue.'
    );
    
    if (confirmed) {
      alert(
        'Annual Tax Return filed successfully with FBR!\n\n' +
        `Reference Number: FBR-ATR-${year}-${Date.now().toString().slice(-6)}\n` +
        'Confirmation email sent to registered address.\n' +
        'Filing receipt can be downloaded from FBR portal.'
      );
    }
  };

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Annual Tax Return</h1>
            <p className="text-gray-600">Annual tax return filing for FY {year}</p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              icon={Download}
              onClick={handleExportData}
            >
              Export Data
            </Button>
            <Button
              variant="secondary"
              icon={FileText}
              onClick={handleGeneratePDF}
            >
              Generate PDF
            </Button>
            <Button
              variant="primary"
              icon={CheckCircle}
              onClick={handleFileFBR}
            >
              File with FBR
            </Button>
          </div>
        </div>

        {/* Filing Status Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl mb-1">Annual Tax Return {year}</h2>
                <p className="text-sm opacity-90">Filing Deadline: December 31, {year}</p>
              </div>
            </div>
            <Badge variant="success">Ready to File</Badge>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Payroll Tax</p>
                <p className="text-gray-900">
                  PKR {(annualSummary.totalPayrollTax / 1000000).toFixed(2)}M
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sales Tax</p>
                <p className="text-gray-900">
                  PKR {(annualSummary.totalSalesTax / 1000000).toFixed(2)}M
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total EOBI</p>
                <p className="text-gray-900">
                  PKR {(annualSummary.totalEOBI / 1000).toFixed(0)}K
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Tax Collected</p>
                <p className="text-gray-900">
                  PKR {(annualSummary.totalTaxCollected / 1000000).toFixed(2)}M
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tax Distribution Chart */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Annual Tax Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taxDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taxDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `PKR ${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Key Statistics */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Key Statistics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Total Employees</p>
                  <p className="text-gray-900">{annualSummary.totalEmployees}</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Payroll Processed</p>
                  <p className="text-gray-900">{annualSummary.totalPayrollProcessed} records</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Average Monthly Tax</p>
                  <p className="text-gray-900">
                    PKR {Math.round(annualSummary.totalTaxCollected / 12).toLocaleString()}
                  </p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-600">Compliance Status</p>
                  <p className="text-green-600">100% Compliant</p>
                </div>
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quarterly Breakdown */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Quarterly Tax Breakdown - {year}</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm text-gray-700">Quarter</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-700">Payroll Tax</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-700">Sales Tax</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-700">EOBI</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-700">Total Tax</th>
                  <th className="text-center py-3 px-4 text-sm text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {quarterlyData.map((quarter, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm text-gray-900">{quarter.quarter}</td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      PKR {quarter.payrollTax.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      PKR {quarter.salesTax.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      PKR {quarter.eobi.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-900 text-right">
                      PKR {quarter.total.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge variant="success">Filed</Badge>
                    </td>
                  </tr>
                ))}
                <tr className="bg-gray-50">
                  <td className="py-3 px-4 text-sm text-gray-900">Annual Total</td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    PKR {annualSummary.totalPayrollTax.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    PKR {annualSummary.totalSalesTax.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    PKR {annualSummary.totalEOBI.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-900 text-right">
                    PKR {annualSummary.totalTaxCollected.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-center">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Declaration & Submission */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Declaration & Submission</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <p className="text-sm text-gray-900">All monthly returns filed on time</p>
                <p className="text-xs text-gray-500">12/12 months filed successfully</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <p className="text-sm text-gray-900">All quarterly returns submitted</p>
                <p className="text-xs text-gray-500">Q1, Q2, Q3, Q4 filed and approved</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <p className="text-sm text-gray-900">Tax calculations verified</p>
                <p className="text-xs text-gray-500">All calculations match FBR requirements</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
              <div>
                <p className="text-sm text-gray-900">Annual return pending submission</p>
                <p className="text-xs text-gray-500">Deadline: December 31, {year}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-900">
              <strong>Note:</strong> This annual tax return is ready for submission to FBR. 
              Please review all figures carefully before filing. Once submitted, amendments may require additional procedures.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}