import { useState } from 'react';
import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Modal } from '../../components/Modal';
import { Upload, Download, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { fbrFilings2024 } from '../../data/mockData';

export default function FBRFiling() {
  const [filings, setFilings] = useState(fbrFilings2024);
  const [showModal, setShowModal] = useState(false);
  const [showNewFilingModal, setShowNewFilingModal] = useState(false);
  const [selectedFiling, setSelectedFiling] = useState<any>(null);
  const [newFiling, setNewFiling] = useState({
    filingType: 'Monthly Sales Tax',
    month: 'January',
    year: 2024,
    amount: 0
  });

  const handleViewDetails = (filing: any) => {
    setSelectedFiling(filing);
    setShowModal(true);
  };

  const handleFileReturn = (filing: any) => {
    const confirmed = confirm(`Are you sure you want to file ${filing.filingType} for ${filing.month} ${filing.year}?`);
    if (confirmed) {
      setFilings(filings.map(f => 
        f.id === filing.id 
          ? { ...f, status: 'filed', referenceNumber: `FBR-${Date.now().toString().slice(-6)}` }
          : f
      ));
      alert(`Tax return filed successfully!\nReference Number: FBR-${Date.now().toString().slice(-6)}`);
      setShowModal(false);
    }
  };

  const handleDownloadReceipt = (filing: any) => {
    alert(`Downloading FBR filing receipt for ${filing.month} ${filing.year}...`);
  };

  const handleCreateNewFiling = () => {
    const filing = {
      id: `FBR-${filings.length + 1}`,
      filingType: newFiling.filingType,
      month: newFiling.month,
      year: newFiling.year,
      amount: newFiling.amount,
      filingDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'pending' as const,
      referenceNumber: ''
    };
    setFilings([filing, ...filings]);
    setShowNewFilingModal(false);
    setNewFiling({
      filingType: 'Monthly Sales Tax',
      month: 'January',
      year: 2024,
      amount: 0
    });
    alert('New filing created successfully!');
  };

  const columns = [
    { header: 'Filing ID', accessor: 'id' },
    { header: 'Filing Type', accessor: 'filingType' },
    { 
      header: 'Period', 
      accessor: 'month',
      cell: (value: string, row: any) => `${value} ${row.year}`
    },
    { 
      header: 'Amount', 
      accessor: 'amount',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { header: 'Filing Date', accessor: 'filingDate' },
    { header: 'Due Date', accessor: 'dueDate' },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => (
        <Badge variant={
          value === 'filed' ? 'success' : 
          value === 'pending' ? 'warning' : 
          'danger'
        }>
          {value.toUpperCase()}
        </Badge>
      )
    },
    {
      header: 'Reference',
      accessor: 'referenceNumber',
      cell: (value: string) => value || '-'
    },
    {
      header: 'Actions',
      accessor: 'id',
      cell: (value: string, row: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewDetails(row)}
            className="text-blue-600 hover:text-blue-800 text-sm"
          >
            View
          </button>
          {row.status === 'filed' && (
            <button
              onClick={() => handleDownloadReceipt(row)}
              className="text-green-600 hover:text-green-800 text-sm"
            >
              Receipt
            </button>
          )}
        </div>
      )
    }
  ];

  const totalFiled = filings.filter(f => f.status === 'filed').length;
  const totalPending = filings.filter(f => f.status === 'pending').length;
  const totalOverdue = filings.filter(f => f.status === 'overdue').length;
  const totalAmount = filings.reduce((sum, f) => sum + f.amount, 0);

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">FBR Filing</h1>
            <p className="text-gray-600">Manage Federal Board of Revenue tax filings</p>
          </div>
          <Button
            variant="primary"
            icon={Upload}
            onClick={() => setShowNewFilingModal(true)}
          >
            New Filing
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Filed</p>
                <p className="text-gray-900">{totalFiled} Returns</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-gray-900">{totalPending} Returns</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overdue</p>
                <p className="text-gray-900">{totalOverdue} Returns</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="text-gray-900">PKR {(totalAmount / 1000000).toFixed(2)}M</p>
              </div>
            </div>
          </div>
        </div>

        {/* FBR Filing Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">FBR Filing Records - 2024</h3>
          <Table 
            columns={columns} 
            data={filings}
          />
        </div>

        {/* Filing Instructions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">FBR Filing Guidelines</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600 mt-1" />
              <div>
                <p className="text-sm text-blue-900">
                  <strong>Monthly Sales Tax Return:</strong> Must be filed by the 15th of the following month
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
              <FileText className="w-5 h-5 text-green-600 mt-1" />
              <div>
                <p className="text-sm text-green-900">
                  <strong>Quarterly Income Tax:</strong> Due within 15 days after the end of each quarter
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <FileText className="w-5 h-5 text-purple-600 mt-1" />
              <div>
                <p className="text-sm text-purple-900">
                  <strong>Annual Tax Return:</strong> Must be filed by December 31st of the tax year
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-1" />
              <div>
                <p className="text-sm text-orange-900">
                  <strong>Penalty:</strong> Late filing may result in penalties and interest charges
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-gray-900 mb-4">Recent Filing Activities</h3>
          <div className="space-y-3">
            {filings.slice(0, 5).map((filing, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    filing.status === 'filed' ? 'bg-green-600' :
                    filing.status === 'pending' ? 'bg-yellow-600' :
                    'bg-red-600'
                  }`}></div>
                  <div>
                    <p className="text-sm text-gray-900">{filing.filingType}</p>
                    <p className="text-xs text-gray-500">
                      {filing.month} {filing.year} • Filed on {filing.filingDate}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-900">PKR {filing.amount.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{filing.referenceNumber}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filing Details Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="FBR Filing Details"
      >
        {selectedFiling && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Filing ID</p>
                <p className="text-gray-900">{selectedFiling.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Filing Type</p>
                <p className="text-gray-900">{selectedFiling.filingType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Period</p>
                <p className="text-gray-900">{selectedFiling.month} {selectedFiling.year}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Amount</p>
                <p className="text-gray-900">PKR {selectedFiling.amount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Filing Date</p>
                <p className="text-gray-900">{selectedFiling.filingDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="text-gray-900">{selectedFiling.dueDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge variant={
                  selectedFiling.status === 'filed' ? 'success' : 
                  selectedFiling.status === 'pending' ? 'warning' : 
                  'danger'
                }>
                  {selectedFiling.status.toUpperCase()}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600">Reference Number</p>
                <p className="text-gray-900">{selectedFiling.referenceNumber || '-'}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <div className="flex gap-3">
                {selectedFiling.status === 'filed' ? (
                  <>
                    <Button
                      variant="secondary"
                      icon={Download}
                      fullWidth
                      onClick={() => handleDownloadReceipt(selectedFiling)}
                    >
                      Download Receipt
                    </Button>
                    <Button
                      variant="secondary"
                      fullWidth
                      onClick={() => setShowModal(false)}
                    >
                      Close
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="primary"
                      icon={Upload}
                      fullWidth
                      onClick={() => handleFileReturn(selectedFiling)}
                    >
                      File Return
                    </Button>
                    <Button
                      variant="secondary"
                      fullWidth
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* New Filing Modal */}
      <Modal
        isOpen={showNewFilingModal}
        onClose={() => setShowNewFilingModal(false)}
        title="Create New FBR Filing"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Filing Type</p>
              <select
                value={newFiling.filingType}
                onChange={(e) => setNewFiling({ ...newFiling, filingType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Monthly Sales Tax">Monthly Sales Tax</option>
                <option value="Quarterly Income Tax">Quarterly Income Tax</option>
                <option value="Annual Tax Return">Annual Tax Return</option>
              </select>
            </div>
            <div>
              <p className="text-sm text-gray-600">Month</p>
              <select
                value={newFiling.month}
                onChange={(e) => setNewFiling({ ...newFiling, month: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="January">January</option>
                <option value="February">February</option>
                <option value="March">March</option>
                <option value="April">April</option>
                <option value="May">May</option>
                <option value="June">June</option>
                <option value="July">July</option>
                <option value="August">August</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
              </select>
            </div>
            <div>
              <p className="text-sm text-gray-600">Year</p>
              <input
                type="number"
                value={newFiling.year}
                onChange={(e) => setNewFiling({ ...newFiling, year: parseInt(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <p className="text-sm text-gray-600">Amount</p>
              <input
                type="number"
                value={newFiling.amount}
                onChange={(e) => setNewFiling({ ...newFiling, amount: parseFloat(e.target.value) })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="flex gap-3">
              <Button
                variant="primary"
                icon={Upload}
                fullWidth
                onClick={handleCreateNewFiling}
              >
                Create Filing
              </Button>
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowNewFilingModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}