import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Save, ArrowRight, Users, Plus, Edit2, Trash2, Info, X, DollarSign } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Department, Designation, PayGrade } from '../../data/mockData';
import { TemplateSelector } from '../../components/TemplateSelector';
import { IndustryTemplate } from '../../data/industryTemplates';

interface CompensationStructure {
  id: string;
  designation: string;
  payGrade: string;
  baseSalary: number;
  allowances: {
    housing: number;
    transport: number;
    medical: number;
    other: number;
  };
  totalPackage: number;
}

export default function JobStructureSetup() {
  const navigate = useNavigate();
  
  // State management
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [payGrades, setPayGrades] = useState<PayGrade[]>([]);
  const [compensationStructures, setCompensationStructures] = useState<CompensationStructure[]>([]);
  
  const [selectedTab, setSelectedTab] = useState<'departments' | 'designations' | 'grades' | 'compensation'>('departments');
  
  // Modal states
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showDesignationModal, setShowDesignationModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [showCompModal, setShowCompModal] = useState(false);
  
  // Form states
  const [deptForm, setDeptForm] = useState({ name: '', code: '', headOfDepartment: '' });
  const [designationForm, setDesignationForm] = useState({ 
    title: '', code: '', department: '', level: 'mid-level' as any, reportsTo: '' 
  });
  const [gradeForm, setGradeForm] = useState({ 
    grade: '', description: '', minSalary: '', maxSalary: '' 
  });
  const [compForm, setCompForm] = useState({
    designation: '', payGrade: '', baseSalary: '', housing: '', transport: '', medical: '', other: ''
  });

  // Template selection handler
  const handleSelectTemplate = (template: IndustryTemplate) => {
    const depts = template.departments.map((d, i) => ({
      ...d,
      id: `dept-${Date.now()}-${i}`
    }));
    
    const desigs = template.designations.map((d, i) => ({
      ...d,
      id: `desig-${Date.now()}-${i}`
    }));
    
    const grades = template.payGrades.map((g, i) => ({
      ...g,
      id: `grade-${Date.now()}-${i}`
    }));
    
    setDepartments(depts);
    setDesignations(desigs);
    setPayGrades(grades);
    
    // Auto-generate basic compensation structures based on designations
    const comps = desigs.map((d, i) => ({
      id: `comp-${Date.now()}-${i}`,
      designation: d.title,
      payGrade: grades[Math.min(i, grades.length - 1)]?.grade || 'Standard',
      baseSalary: 50000 + (i * 20000),
      allowances: {
        housing: 10000 + (i * 3000),
        transport: 5000 + (i * 1000),
        medical: 3000,
        other: 2000
      },
      totalPackage: 0
    }));
    
    // Calculate total packages
    comps.forEach(c => {
      c.totalPackage = c.baseSalary + c.allowances.housing + c.allowances.transport + c.allowances.medical + c.allowances.other;
    });
    
    setCompensationStructures(comps);
    setShowTemplateSelector(false);
  };

  // CRUD Operations - Departments
  const handleAddDepartment = () => {
    const newDept: Department = {
      id: `dept-${Date.now()}`,
      name: deptForm.name,
      code: deptForm.code,
      headOfDepartment: deptForm.headOfDepartment || undefined,
      status: 'active'
    };
    setDepartments([...departments, newDept]);
    setDeptForm({ name: '', code: '', headOfDepartment: '' });
    setShowDeptModal(false);
  };

  const handleDeleteDepartment = (id: string) => {
    if (confirm('Are you sure you want to delete this department?')) {
      setDepartments(departments.filter(d => d.id !== id));
    }
  };

  // CRUD Operations - Designations
  const handleAddDesignation = () => {
    const newDesig: Designation = {
      id: `desig-${Date.now()}`,
      title: designationForm.title,
      code: designationForm.code,
      department: designationForm.department,
      level: designationForm.level,
      reportsTo: designationForm.reportsTo || undefined,
      status: 'active'
    };
    setDesignations([...designations, newDesig]);
    setDesignationForm({ title: '', code: '', department: '', level: 'mid-level', reportsTo: '' });
    setShowDesignationModal(false);
  };

  const handleDeleteDesignation = (id: string) => {
    if (confirm('Are you sure you want to delete this designation?')) {
      setDesignations(designations.filter(d => d.id !== id));
    }
  };

  // CRUD Operations - Pay Grades
  const handleAddGrade = () => {
    const newGrade: PayGrade = {
      id: `grade-${Date.now()}`,
      grade: gradeForm.grade,
      description: gradeForm.description,
      minSalary: parseInt(gradeForm.minSalary),
      maxSalary: parseInt(gradeForm.maxSalary),
      status: 'active'
    };
    setPayGrades([...payGrades, newGrade]);
    setGradeForm({ grade: '', description: '', minSalary: '', maxSalary: '' });
    setShowGradeModal(false);
  };

  const handleDeleteGrade = (id: string) => {
    if (confirm('Are you sure you want to delete this pay grade?')) {
      setPayGrades(payGrades.filter(g => g.id !== id));
    }
  };

  // CRUD Operations - Compensation Structures
  const handleAddCompensation = () => {
    const housing = parseInt(compForm.housing) || 0;
    const transport = parseInt(compForm.transport) || 0;
    const medical = parseInt(compForm.medical) || 0;
    const other = parseInt(compForm.other) || 0;
    const baseSalary = parseInt(compForm.baseSalary) || 0;
    
    const newComp: CompensationStructure = {
      id: `comp-${Date.now()}`,
      designation: compForm.designation,
      payGrade: compForm.payGrade,
      baseSalary: baseSalary,
      allowances: { housing, transport, medical, other },
      totalPackage: baseSalary + housing + transport + medical + other
    };
    setCompensationStructures([...compensationStructures, newComp]);
    setCompForm({ designation: '', payGrade: '', baseSalary: '', housing: '', transport: '', medical: '', other: '' });
    setShowCompModal(false);
  };

  const handleDeleteCompensation = (id: string) => {
    if (confirm('Are you sure you want to delete this compensation structure?')) {
      setCompensationStructures(compensationStructures.filter(c => c.id !== id));
    }
  };

  const handleContinue = () => {
    if (departments.length === 0 || designations.length === 0 || payGrades.length === 0) {
      alert('Please add at least one department, designation, and pay grade before continuing.');
      return;
    }
    navigate('/setup/tax-welcome');
  };

  const handleStartFromScratch = () => {
    setShowTemplateSelector(false);
  };

  if (showTemplateSelector) {
    return (
      <Layout userRole="admin">
        <TemplateSelector 
          onSelectTemplate={handleSelectTemplate}
          onStartFromScratch={handleStartFromScratch}
        />
      </Layout>
    );
  }

  return (
    <Layout userRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-1">Job Structure & Compensation Setup</h1>
          <p className="text-gray-600">
            Configure your organization's departments, roles, pay grades, and compensation structures
          </p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-sm text-blue-800">
              <p className="font-medium mb-1">Step 2 of 5: Define Your Organizational Structure</p>
              <p>Set up departments, designations, pay grades, and compensation packages. This unified configuration ensures consistency across HR and payroll processes.</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg border border-gray-200 p-1 inline-flex gap-1">
          <button
            onClick={() => setSelectedTab('departments')}
            className={`px-4 py-2 rounded text-sm transition-colors ${
              selectedTab === 'departments'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Departments ({departments.length})
          </button>
          <button
            onClick={() => setSelectedTab('designations')}
            className={`px-4 py-2 rounded text-sm transition-colors ${
              selectedTab === 'designations'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Designations ({designations.length})
          </button>
          <button
            onClick={() => setSelectedTab('grades')}
            className={`px-4 py-2 rounded text-sm transition-colors ${
              selectedTab === 'grades'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Pay Grades ({payGrades.length})
          </button>
          <button
            onClick={() => setSelectedTab('compensation')}
            className={`px-4 py-2 rounded text-sm transition-colors ${
              selectedTab === 'compensation'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Compensation ({compensationStructures.length})
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          {selectedTab === 'departments' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Departments</h3>
                <Button variant="primary" icon={Plus} onClick={() => setShowDeptModal(true)}>
                  Add Department
                </Button>
              </div>
              {departments.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="mb-2">No departments added yet</p>
                  <p className="text-sm">Click "Add Department" to create your first department</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Department Name</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Code</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Head</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Status</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {departments.map((dept) => (
                        <tr key={dept.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900">{dept.name}</td>
                          <td className="py-3 px-4 text-sm text-gray-900">{dept.code}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{dept.headOfDepartment || '-'}</td>
                          <td className="py-3 px-4 text-sm">
                            <Badge variant="success">Active</Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-right">
                            <button
                              onClick={() => handleDeleteDepartment(dept.id)}
                              className="text-red-600 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {selectedTab === 'designations' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Designations</h3>
                <Button variant="primary" icon={Plus} onClick={() => setShowDesignationModal(true)}>
                  Add Designation
                </Button>
              </div>
              {designations.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Users className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="mb-2">No designations added yet</p>
                  <p className="text-sm">Click "Add Designation" to create job titles</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Title</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Code</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Department</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Level</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {designations.map((desig) => (
                        <tr key={desig.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900">{desig.title}</td>
                          <td className="py-3 px-4 text-sm text-gray-900">{desig.code}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{desig.department}</td>
                          <td className="py-3 px-4 text-sm">
                            <Badge variant="info">{desig.level}</Badge>
                          </td>
                          <td className="py-3 px-4 text-sm text-right">
                            <button
                              onClick={() => handleDeleteDesignation(desig.id)}
                              className="text-red-600 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {selectedTab === 'grades' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Pay Grades</h3>
                <Button variant="primary" icon={Plus} onClick={() => setShowGradeModal(true)}>
                  Add Pay Grade
                </Button>
              </div>
              {payGrades.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="mb-2">No pay grades added yet</p>
                  <p className="text-sm">Click "Add Pay Grade" to define salary ranges</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Grade</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Description</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Min Salary</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Max Salary</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payGrades.map((grade) => (
                        <tr key={grade.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm text-gray-900 font-medium">{grade.grade}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{grade.description}</td>
                          <td className="py-3 px-4 text-sm text-gray-900 text-right">
                            PKR {grade.minSalary.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-900 text-right">
                            PKR {grade.maxSalary.toLocaleString()}
                          </td>
                          <td className="py-3 px-4 text-sm text-right">
                            <button
                              onClick={() => handleDeleteGrade(grade.id)}
                              className="text-red-600 hover:text-red-700 p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {selectedTab === 'compensation' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Compensation Structures</h3>
                <Button variant="primary" icon={Plus} onClick={() => setShowCompModal(true)}>
                  Add Compensation
                </Button>
              </div>
              {compensationStructures.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="mb-2">No compensation structures added yet</p>
                  <p className="text-sm">Click "Add Compensation" to define salary packages</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Designation</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-700">Pay Grade</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Base Salary</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Allowances</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Total Package</th>
                        <th className="text-right py-3 px-4 text-sm text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compensationStructures.map((comp) => {
                        const totalAllowances = comp.allowances.housing + comp.allowances.transport + comp.allowances.medical + comp.allowances.other;
                        return (
                          <tr key={comp.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-gray-900">{comp.designation}</td>
                            <td className="py-3 px-4 text-sm text-gray-600">{comp.payGrade}</td>
                            <td className="py-3 px-4 text-sm text-gray-900 text-right">
                              PKR {comp.baseSalary.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-900 text-right">
                              PKR {totalAllowances.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-sm text-green-600 font-medium text-right">
                              PKR {comp.totalPackage.toLocaleString()}
                            </td>
                            <td className="py-3 px-4 text-sm text-right">
                              <button
                                onClick={() => handleDeleteCompensation(comp.id)}
                                className="text-red-600 hover:text-red-700 p-1"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/setup')}
            className="text-gray-600 hover:text-gray-800"
          >
            ← Back to Setup Wizard
          </button>
          <Button variant="primary" icon={ArrowRight} onClick={handleContinue}>
            Continue to Tax Configuration
          </Button>
        </div>

        {/* Department Modal */}
        {showDeptModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Add Department</h3>
                <button onClick={() => setShowDeptModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Department Name *</label>
                  <input
                    type="text"
                    value={deptForm.name}
                    onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Human Resources"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Department Code *</label>
                  <input
                    type="text"
                    value={deptForm.code}
                    onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., HR"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Head of Department</label>
                  <input
                    type="text"
                    value={deptForm.headOfDepartment}
                    onChange={(e) => setDeptForm({ ...deptForm, headOfDepartment: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="Optional"
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setShowDeptModal(false)} fullWidth>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleAddDepartment} fullWidth>
                    Add Department
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Designation Modal */}
        {showDesignationModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Add Designation</h3>
                <button onClick={() => setShowDesignationModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Title *</label>
                  <input
                    type="text"
                    value={designationForm.title}
                    onChange={(e) => setDesignationForm({ ...designationForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Senior Manager"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Code *</label>
                  <input
                    type="text"
                    value={designationForm.code}
                    onChange={(e) => setDesignationForm({ ...designationForm, code: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., SM"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Department *</label>
                  <select
                    value={designationForm.department}
                    onChange={(e) => setDesignationForm({ ...designationForm, department: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept.id} value={dept.name}>{dept.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Level *</label>
                  <select
                    value={designationForm.level}
                    onChange={(e) => setDesignationForm({ ...designationForm, level: e.target.value as any })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="entry-level">Entry Level</option>
                    <option value="junior">Junior</option>
                    <option value="mid-level">Mid Level</option>
                    <option value="senior">Senior</option>
                    <option value="lead">Lead</option>
                    <option value="management">Management</option>
                    <option value="executive">Executive</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setShowDesignationModal(false)} fullWidth>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleAddDesignation} fullWidth>
                    Add Designation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pay Grade Modal */}
        {showGradeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Add Pay Grade</h3>
                <button onClick={() => setShowGradeModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Grade *</label>
                  <input
                    type="text"
                    value={gradeForm.grade}
                    onChange={(e) => setGradeForm({ ...gradeForm, grade: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Grade A"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Description *</label>
                  <input
                    type="text"
                    value={gradeForm.description}
                    onChange={(e) => setGradeForm({ ...gradeForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Senior Management Level"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Min Salary *</label>
                    <input
                      type="number"
                      value={gradeForm.minSalary}
                      onChange={(e) => setGradeForm({ ...gradeForm, minSalary: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="50000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Max Salary *</label>
                    <input
                      type="number"
                      value={gradeForm.maxSalary}
                      onChange={(e) => setGradeForm({ ...gradeForm, maxSalary: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="100000"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setShowGradeModal(false)} fullWidth>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleAddGrade} fullWidth>
                    Add Pay Grade
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compensation Modal */}
        {showCompModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900">Add Compensation Structure</h3>
                <button onClick={() => setShowCompModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Designation *</label>
                    <select
                      value={compForm.designation}
                      onChange={(e) => setCompForm({ ...compForm, designation: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select</option>
                      {designations.map((desig) => (
                        <option key={desig.id} value={desig.title}>{desig.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Pay Grade *</label>
                    <select
                      value={compForm.payGrade}
                      onChange={(e) => setCompForm({ ...compForm, payGrade: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="">Select</option>
                      {payGrades.map((grade) => (
                        <option key={grade.id} value={grade.grade}>{grade.grade}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Base Salary *</label>
                  <input
                    type="number"
                    value={compForm.baseSalary}
                    onChange={(e) => setCompForm({ ...compForm, baseSalary: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    placeholder="50000"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Housing Allowance</label>
                    <input
                      type="number"
                      value={compForm.housing}
                      onChange={(e) => setCompForm({ ...compForm, housing: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="10000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Transport Allowance</label>
                    <input
                      type="number"
                      value={compForm.transport}
                      onChange={(e) => setCompForm({ ...compForm, transport: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="5000"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Medical Allowance</label>
                    <input
                      type="number"
                      value={compForm.medical}
                      onChange={(e) => setCompForm({ ...compForm, medical: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="3000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Other Allowance</label>
                    <input
                      type="number"
                      value={compForm.other}
                      onChange={(e) => setCompForm({ ...compForm, other: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      placeholder="2000"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setShowCompModal(false)} fullWidth>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={handleAddCompensation} fullWidth>
                    Add Compensation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
