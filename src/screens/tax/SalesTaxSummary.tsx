import { useState } from 'react';
import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Download, TrendingUp, DollarSign } from 'lucide-react';
import { salesTaxRecords2024 } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts';

export default function SalesTaxSummary() {
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');

  const totalSales = salesTaxRecords2024.reduce((sum, record) => sum + record.totalSales, 0);
  const totalTaxCollected = salesTaxRecords2024.reduce((sum, record) => sum + record.totalTaxCollected, 0);
  const totalGST = salesTaxRecords2024.reduce((sum, record) => sum + record.gstCollected, 0);
  const totalSalesTax = salesTaxRecords2024.reduce((sum, record) => sum + record.salesTaxCollected, 0);

  const handleExport = () => {
    const csvContent = [
      ['Month', 'Year', 'Total Sales', 'Taxable Amount', 'GST Collected', 'Sales Tax Collected', 'Total Tax', 'Status'].join(','),
      ...salesTaxRecords2024.map(record => 
        [record.month, record.year, record.totalSales, record.taxableAmount, 
         record.gstCollected, record.salesTaxCollected, record.totalTaxCollected, record.status].join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales-tax-summary-2024.csv`;
    a.click();
  };

  const columns = [
    { header: 'Month', accessor: 'month' },
    { header: 'Year', accessor: 'year' },
    { 
      header: 'Total Sales', 
      accessor: 'totalSales',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Taxable Amount', 
      accessor: 'taxableAmount',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'GST Collected', 
      accessor: 'gstCollected',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Sales Tax', 
      accessor: 'salesTaxCollected',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Total Tax', 
      accessor: 'totalTaxCollected',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => (
        <Badge variant={value === 'filed' ? 'success' : 'warning'}>
          {value.toUpperCase()}
        </Badge>
      )
    }
  ];

  const chartData = salesTaxRecords2024.map(record => ({
    month: record.month.substring(0, 3),
    sales: record.totalSales,
    tax: record.totalTaxCollected,
    gst: record.gstCollected,
    salesTax: record.salesTaxCollected
  }));

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Sales Tax Summary</h1>
            <p className="text-gray-600">Overview of sales tax collection for 2024</p>
          </div>
          <Button
            variant="secondary"
            icon={Download}
            onClick={handleExport}
          >
            Export Summary
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sales (2024)</p>
                <p className="text-gray-900">PKR {(totalSales / 1000000).toFixed(2)}M</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total GST Collected</p>
                <p className="text-gray-900">PKR {(totalGST / 1000000).toFixed(2)}M</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Sales Tax</p>
                <p className="text-gray-900">PKR {(totalSalesTax / 1000000).toFixed(2)}M</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Tax Collected</p>
                <p className="text-gray-900">PKR {(totalTaxCollected / 1000000).toFixed(2)}M</p>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">Monthly Sales & Tax Collection</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `PKR ${value.toLocaleString()}`} />
                <Legend />
                <Bar dataKey="sales" fill="#3B82F6" name="Total Sales" />
                <Bar dataKey="tax" fill="#10B981" name="Tax Collected" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-gray-900 mb-4">GST vs Sales Tax Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `PKR ${value.toLocaleString()}`} />
                <Legend />
                <Line type="monotone" dataKey="gst" stroke="#10B981" name="GST" strokeWidth={2} />
                <Line type="monotone" dataKey="salesTax" stroke="#F59E0B" name="Sales Tax" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sales Tax Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Monthly Sales Tax Records - 2024</h3>
          <Table 
            columns={columns} 
            data={salesTaxRecords2024}
          />
        </div>

        {/* Tax Rate Analysis */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Tax Rate Analysis</h3>
          <div className="space-y-3">
            {salesTaxRecords2024.slice(0, 6).map((record, index) => {
              const effectiveTaxRate = ((record.totalTaxCollected / record.totalSales) * 100).toFixed(2);
              const gstRate = ((record.gstCollected / record.taxableAmount) * 100).toFixed(2);
              
              return (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <p className="text-gray-900">{record.month} 2024</p>
                    <p className="text-sm text-gray-500">
                      Effective Tax Rate: {effectiveTaxRate}% | GST Rate: {gstRate}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Sales: PKR {(record.totalSales / 1000000).toFixed(2)}M</p>
                    <p className="text-sm text-green-600">Tax: PKR {(record.totalTaxCollected / 1000).toFixed(0)}K</p>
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
