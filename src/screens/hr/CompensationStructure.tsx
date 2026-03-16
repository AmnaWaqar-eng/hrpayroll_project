import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Modal } from '../../components/Modal';
import { Badge } from '../../components/Badge';
import { Plus, Search, Edit, Trash2, DollarSign, Info } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { compensationStructures, CompensationStructure } from '../../data/mockData';
import { getCompensationTemplate, generateCompensationStructuresFromTemplate } from '../../data/compensationTemplates';

export default function CompensationStructure() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingStructure, setEditingStructure] = useState<CompensationStructure | null>(null);
  const [structures, setStructures] = useState<CompensationStructure[]>(compensationStructures);
  const [isSetupMode, setIsSetupMode] = useState(false);
  
  const [formData, setFormData] = useState<Partial<CompensationStructure>>({
    designation: '',
    payGrade: '',
    department: '',
    baseSalary: 0,
    houseAllowance: 0,
    transportAllowance: 0,
    medicalAllowance: 0,
    bonusPercentage: 0,
    performanceBonusEligible: true,
    leaveEntitlement: 20,
    overtimeEligible: false,
    overtimeRate: 0,
    effectiveDate: '',
    status: 'active'
  });

  // Load template data if coming from setup wizard
  useEffect(() => {
    const setupMode = searchParams.get('setup') === 'true';
    const templateId = searchParams.get('template');
    const mode = searchParams.get('mode');
    
    setIsSetupMode(setupMode);

    if (templateId && templateId !== 'scratch') {
      // Load template structures
      const templateStructures = generateCompensationStructuresFromTemplate(templateId);
      setStructures(templateStructures);
    } else if (mode === 'scratch') {
      // Start with empty structures
      setStructures([]);
    }
  }, [searchParams]);

  // Filter structures based on search query
  const filteredStructures = structures.filter(structure =>
    structure.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
    structure.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    structure.payGrade.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenModal = (structure?: CompensationStructure) => {
    if (structure) {
      setEditingStructure(structure);
      setFormData(structure);
    } else {
      setEditingStructure(null);
      setFormData({
        designation: '',
        payGrade: '',
        department: '',
        baseSalary: 0,
        houseAllowance: 0,
        transportAllowance: 0,
        medicalAllowance: 0,
        bonusPercentage: 0,
        performanceBonusEligible: true,
        leaveEntitlement: 20,
        overtimeEligible: false,
        overtimeRate: 0,
        effectiveDate: '',
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingStructure(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send data to backend
    console.log('Compensation structure data:', formData);
    
    // Show success message
    alert(`Compensation structure ${editingStructure ? 'updated' : 'created'} successfully!`);
    
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this compensation structure?')) {
      console.log('Deleting structure:', id);
      alert('Compensation structure deleted successfully!');
    }
  };

  const columns = [
    { 
      header: 'Designation',
      accessor: 'designation', 
      cell: (value: string, row: CompensationStructure) => (
        <div>
          <div className="text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">{row.payGrade}</div>
        </div>
      )
    },
    { header: 'Department', accessor: 'department' },
    { 
      header: 'Base Salary',
      accessor: 'baseSalary', 
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    { 
      header: 'Total Allowances',
      accessor: 'allowances', 
      cell: (_: any, row: CompensationStructure) => {
        const total = row.houseAllowance + row.transportAllowance + row.medicalAllowance;
        return `PKR ${total.toLocaleString()}`;
      }
    },
    { 
      header: 'Bonus %',
      accessor: 'bonusPercentage', 
      cell: (value: number) => `${value}%`
    },
    { 
      header: 'Leaves',
      accessor: 'leaveEntitlement', 
      cell: (value: number) => `${value} days`
    },
    { 
      header: 'Status',
      accessor: 'status', 
      cell: (value: string) => (
        <Badge variant={value === 'active' ? 'success' : 'secondary'}>
          {value}
        </Badge>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      cell: (_: any, row: CompensationStructure) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleOpenModal(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="Edit"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(row.id)}
            className="p-1 text-red-600 hover:bg-red-50 rounded"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        {/* Setup Mode Banner */}
        {isSetupMode && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-blue-900 mb-1">
                  Setup Mode: Configure Your Compensation Structures
                </h3>
                <p className="text-sm text-blue-700 mb-2">
                  {structures.length > 0 
                    ? `You have ${structures.length} compensation structure(s) loaded. You can edit them, add more, or delete unwanted ones.`
                    : "You're starting from scratch. Click '+ Add Structure' to create your first compensation package."}
                </p>
                <p className="text-xs text-blue-600">
                  💡 Tip: These structures will auto-fill salary fields when adding new employees.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-gray-900 mb-1">Compensation Structure</h1>
            <p className="text-gray-600">Manage designation-based salary structures and benefits</p>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="w-4 h-4 mr-2" />
            Add Structure
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Total Structures</p>
                <p className="text-gray-900">{structures.length}</p>
              </div>
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Active Structures</p>
                <p className="text-gray-900">{structures.filter(s => s.status === 'active').length}</p>
              </div>
              <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Avg Base Salary</p>
                <p className="text-gray-900">
                  PKR {Math.round(structures.reduce((sum, s) => sum + s.baseSalary, 0) / structures.length).toLocaleString()}
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Departments</p>
                <p className="text-gray-900">{new Set(structures.map(s => s.department)).size}</p>
              </div>
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by designation, department, or pay grade..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {filteredStructures.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <DollarSign className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-gray-900 mb-2">No Compensation Structures Found</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                {searchQuery 
                  ? `No structures match "${searchQuery}". Try a different search term.`
                  : "Get started by creating your first compensation structure. Define salary packages, allowances, and benefits for different designations."}
              </p>
              {!searchQuery && (
                <Button onClick={() => handleOpenModal()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Structure
                </Button>
              )}
            </div>
          ) : (
            <Table columns={columns} data={filteredStructures} />
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <Modal
          isOpen={showModal}
          onClose={handleCloseModal}
          title={editingStructure ? 'Edit Compensation Structure' : 'Add Compensation Structure'}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Basic Information */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Designation *</label>
                <input
                  type="text"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Pay Grade *</label>
                <select
                  name="payGrade"
                  value={formData.payGrade}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Pay Grade</option>
                  <option value="Executive">Executive</option>
                  <option value="Senior Management">Senior Management</option>
                  <option value="Senior">Senior</option>
                  <option value="Mid-Level">Mid-Level</option>
                  <option value="Junior">Junior</option>
                  <option value="Entry-Level">Entry-Level</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Department</option>
                  <option value="Management">Management</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Sales">Sales</option>
                  <option value="Marketing">Marketing</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Base Salary (PKR) *</label>
                <input
                  type="number"
                  name="baseSalary"
                  value={formData.baseSalary}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Allowances */}
            <div>
              <h3 className="text-gray-900 mb-3">Allowances</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">House Allowance (PKR)</label>
                  <input
                    type="number"
                    name="houseAllowance"
                    value={formData.houseAllowance}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Transport Allowance (PKR)</label>
                  <input
                    type="number"
                    name="transportAllowance"
                    value={formData.transportAllowance}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Medical Allowance (PKR)</label>
                  <input
                    type="number"
                    name="medicalAllowance"
                    value={formData.medicalAllowance}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Bonus and Benefits */}
            <div>
              <h3 className="text-gray-900 mb-3">Bonus & Benefits</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Bonus Percentage (%)</label>
                  <input
                    type="number"
                    name="bonusPercentage"
                    value={formData.bonusPercentage}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">Leave Entitlement (Days)</label>
                  <input
                    type="number"
                    name="leaveEntitlement"
                    value={formData.leaveEntitlement}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="performanceBonusEligible"
                    checked={formData.performanceBonusEligible}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm text-gray-700">Performance Bonus Eligible</label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="overtimeEligible"
                    checked={formData.overtimeEligible}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm text-gray-700">Overtime Eligible</label>
                </div>
              </div>

              {formData.overtimeEligible && (
                <div className="mt-4">
                  <label className="block text-sm text-gray-700 mb-2">Overtime Rate Multiplier</label>
                  <input
                    type="number"
                    name="overtimeRate"
                    value={formData.overtimeRate}
                    onChange={handleChange}
                    min="0"
                    step="0.1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., 1.5 for 1.5x pay"
                  />
                </div>
              )}
            </div>

            {/* Status and Effective Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Effective Date *</label>
                <input
                  type="date"
                  name="effectiveDate"
                  value={formData.effectiveDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button variant="secondary" onClick={handleCloseModal} type="button">
                Cancel
              </Button>
              <Button type="submit">
                {editingStructure ? 'Update' : 'Create'} Structure
              </Button>
            </div>
          </form>
        </Modal>
      )}
    </Layout>
  );
}