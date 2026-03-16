import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Save, X, Info } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { compensationStructures } from '../../data/mockData';

export default function AddEditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    cnic: '',
    address: '',
    employeeId: '',
    designation: '',
    jobTitle: '',
    department: '',
    employmentType: 'full-time',
    joiningDate: '',
    reportingManager: '',
    basicSalary: '',
    housingAllowance: '',
    transportAllowance: '',
    otherAllowances: '',
    bankAccount: '',
    bankName: '',
    allowOverride: false
  });

  const [selectedCompStructure, setSelectedCompStructure] = useState<any>(null);

  // Handle designation change and auto-fill compensation
  const handleDesignationChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const designation = e.target.value;
    setFormData(prev => ({ ...prev, designation }));

    if (designation) {
      const structure = compensationStructures.find(s => s.designation === designation && s.status === 'active');
      if (structure) {
        setSelectedCompStructure(structure);
        
        // Auto-fill salary fields if override is not enabled
        if (!formData.allowOverride) {
          setFormData(prev => ({
            ...prev,
            designation,
            department: structure.department,
            basicSalary: structure.baseSalary.toString(),
            housingAllowance: structure.houseAllowance.toString(),
            transportAllowance: structure.transportAllowance.toString(),
            otherAllowances: structure.medicalAllowance.toString(),
          }));
        }
      } else {
        setSelectedCompStructure(null);
      }
    } else {
      setSelectedCompStructure(null);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Here you would normally send data to backend
    console.log('Employee data:', formData);
    
    // Show success message
    alert(`Employee ${isEdit ? 'updated' : 'created'} successfully!`);
    
    // Navigate back to employee list
    navigate('/hr/employees');
  };

  return (
    <Layout userRole="hr">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-gray-900 mb-1">{isEdit ? 'Edit Employee' : 'Add New Employee'}</h1>
          <p className="text-gray-600">Enter employee information below</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Personal Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">First Name *</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">CNIC / ID Number</label>
                <input
                  type="text"
                  name="cnic"
                  value={formData.cnic}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-2">Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Job Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Employee ID *</label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleChange}
                  required
                  placeholder="EMP-001"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-700 mb-2">Designation *</label>
                <select
                  name="designation"
                  value={formData.designation}
                  onChange={handleDesignationChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Designation</option>
                  {compensationStructures
                    .filter(s => s.status === 'active')
                    .map(structure => (
                      <option key={structure.id} value={structure.designation}>
                        {structure.designation} ({structure.payGrade})
                      </option>
                    ))
                  }
                </select>
                <p className="text-xs text-gray-500 mt-1">Salary structure will auto-fill based on designation</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Job Title *</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Department *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={!!selectedCompStructure && !formData.allowOverride}
                >
                  <option value="">Select Department</option>
                  <option value="Management">Management</option>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                  <option value="Finance">Finance</option>
                </select>
                {selectedCompStructure && !formData.allowOverride && (
                  <p className="text-xs text-gray-500 mt-1">Auto-filled from compensation structure</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Employment Type *</label>
                <select
                  name="employmentType"
                  value={formData.employmentType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="full-time">Full Time</option>
                  <option value="part-time">Part Time</option>
                  <option value="contract">Contract</option>
                  <option value="intern">Intern</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Joining Date *</label>
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Reporting Manager</label>
                <select
                  name="reportingManager"
                  value={formData.reportingManager}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Manager</option>
                  <option value="1">John Smith</option>
                  <option value="2">Sarah Johnson</option>
                  <option value="3">Mike Wilson</option>
                </select>
              </div>
            </div>
          </div>

          {/* Salary Structure */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Salary Structure</h2>
            
            {/* Designation Selection Info */}
            {selectedCompStructure && (
              <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <Info className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-blue-900 mb-2">
                      <strong>Compensation structure applied:</strong> {selectedCompStructure.designation} - {selectedCompStructure.payGrade}
                    </p>
                    <div className="grid grid-cols-2 gap-2 text-xs text-blue-700">
                      <div>• Base Salary: PKR {selectedCompStructure.baseSalary.toLocaleString()}</div>
                      <div>• House Allowance: PKR {selectedCompStructure.houseAllowance.toLocaleString()}</div>
                      <div>• Transport Allowance: PKR {selectedCompStructure.transportAllowance.toLocaleString()}</div>
                      <div>• Medical Allowance: PKR {selectedCompStructure.medicalAllowance.toLocaleString()}</div>
                      <div>• Bonus: {selectedCompStructure.bonusPercentage}%</div>
                      <div>• Leave Entitlement: {selectedCompStructure.leaveEntitlement} days</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Basic Salary *</label>
                <input
                  type="number"
                  name="basicSalary"
                  value={formData.basicSalary}
                  onChange={handleChange}
                  required
                  placeholder="0"
                  disabled={!!selectedCompStructure && !formData.allowOverride}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                />
                {selectedCompStructure && !formData.allowOverride && (
                  <p className="text-xs text-gray-500 mt-1">Auto-filled from compensation structure</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Housing Allowance</label>
                <input
                  type="number"
                  name="housingAllowance"
                  value={formData.housingAllowance}
                  onChange={handleChange}
                  placeholder="0"
                  disabled={!!selectedCompStructure && !formData.allowOverride}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                />
                {selectedCompStructure && !formData.allowOverride && (
                  <p className="text-xs text-gray-500 mt-1">Auto-filled from compensation structure</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Transport Allowance</label>
                <input
                  type="number"
                  name="transportAllowance"
                  value={formData.transportAllowance}
                  onChange={handleChange}
                  placeholder="0"
                  disabled={!!selectedCompStructure && !formData.allowOverride}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                />
                {selectedCompStructure && !formData.allowOverride && (
                  <p className="text-xs text-gray-500 mt-1">Auto-filled from compensation structure</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Other Allowances (Medical)</label>
                <input
                  type="number"
                  name="otherAllowances"
                  value={formData.otherAllowances}
                  onChange={handleChange}
                  placeholder="0"
                  disabled={!!selectedCompStructure && !formData.allowOverride}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                />
                {selectedCompStructure && !formData.allowOverride && (
                  <p className="text-xs text-gray-500 mt-1">Auto-filled from compensation structure</p>
                )}
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Bank Account Number</label>
                <input
                  type="text"
                  name="bankAccount"
                  value={formData.bankAccount}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Bank Name</label>
                <input
                  type="text"
                  name="bankName"
                  value={formData.bankName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Override Option */}
            {selectedCompStructure && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="allowOverride"
                    checked={formData.allowOverride}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Allow manual override of compensation structure
                  </span>
                </label>
                <p className="text-xs text-gray-500 ml-6 mt-1">
                  Check this to manually adjust salary fields instead of using the predefined structure
                </p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <Button type="submit" variant="primary" icon={Save}>
              {isEdit ? 'Update Employee' : 'Create Employee'}
            </Button>
            <Button type="button" variant="secondary" icon={X} onClick={() => navigate('/hr/employees')}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}