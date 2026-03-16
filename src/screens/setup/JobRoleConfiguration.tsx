import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { Save, ArrowRight, Users, Plus, Edit2, Trash2, Info, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Department, Designation, PayGrade } from '../../data/mockData';
import { TemplateSelector } from '../../components/TemplateSelector';
import { IndustryTemplate } from '../../data/industryTemplates';

export default function JobRoleConfiguration() {
  const navigate = useNavigate();
  
  // State management
  const [showTemplateSelector, setShowTemplateSelector] = useState(true);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [payGrades, setPayGrades] = useState<PayGrade[]>([]);
  
  const [selectedTab, setSelectedTab] = useState<'departments' | 'designations' | 'grades'>('departments');
  
  // Modal states
  const [showDeptModal, setShowDeptModal] = useState(false);
  const [showDesignationModal, setShowDesignationModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  
  // Form states
  const [deptForm, setDeptForm] = useState({ name: '', code: '', headOfDepartment: '' });
  const [designationForm, setDesignationForm] = useState({ 
    title: '', code: '', department: '', level: 'mid-level' as any, reportsTo: '' 
  });
  const [gradeForm, setGradeForm] = useState({ 
    grade: '', description: '', minSalary: '', maxSalary: '' 
  });

  // Template selection handler
  const handleSelectTemplate = (template: IndustryTemplate) => {
    // Apply template data with IDs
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
    const newDesignation: Designation = {
      id: `desig-${Date.now()}`,
      title: designationForm.title,
      code: designationForm.code,
      department: designationForm.department,
      level: designationForm.level,
      reportsTo: designationForm.reportsTo || undefined,
      status: 'active'
    };
    setDesignations([...designations, newDesignation]);
    setDesignationForm({ title: '', code: '', department: '', level: 'mid-level', reportsTo: '' });
    setShowDesignationModal(false);
  };

  const handleDeleteDesignation = (id: string) => {
    if (confirm('Are you sure you want to delete this designation?')) {
      setDesignations(designations.filter(d => d.id !== id));
    }
  };

  // CRUD Operations - Pay Grades
  const handleAddPayGrade = () => {
    const newGrade: PayGrade = {
      id: `grade-${Date.now()}`,
      grade: gradeForm.grade,
      description: gradeForm.description,
      minSalary: Number(gradeForm.minSalary),
      maxSalary: Number(gradeForm.maxSalary),
      status: 'active'
    };
    setPayGrades([...payGrades, newGrade]);
    setGradeForm({ grade: '', description: '', minSalary: '', maxSalary: '' });
    setShowGradeModal(false);
  };

  const handleDeletePayGrade = (id: string) => {
    if (confirm('Are you sure you want to delete this pay grade?')) {
      setPayGrades(payGrades.filter(g => g.id !== id));
    }
  };

  const handleContinue = () => {
    // Validation
    if (departments.length === 0) {
      alert('Please add at least one department before continuing.');
      return;
    }
    if (designations.length === 0) {
      alert('Please add at least one designation before continuing.');
      return;
    }
    if (payGrades.length === 0) {
      alert('Please add at least one pay grade before continuing.');
      return;
    }

    // Save to localStorage or backend
    console.log('Saving configuration:', { departments, designations, payGrades });
    alert('Job & Role configuration saved successfully!');
    navigate('/hr/compensation?setup=true');
  };

  // Show template selector first
  if (showTemplateSelector) {
    return (
      <Layout userRole="admin">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-8 h-8" />
              <div>
                <h1 className="text-white mb-1">Step 2: Job & Role Configuration</h1>
                <p className="text-purple-100">Define departments, designations, and organizational hierarchy</p>
              </div>
            </div>
          </div>

          <TemplateSelector 
            onSelectTemplate={handleSelectTemplate}
            onSkip={() => setShowTemplateSelector(false)}
          />

          <div className="flex items-center justify-between">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => navigate('/setup/organization')}
            >
              Back to Previous Step
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Main configuration screen
  return (
    <Layout userRole="admin">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg p-6">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8" />
            <div>
              <h1 className="text-white mb-1">Step 2: Job & Role Configuration</h1>
              <p className="text-purple-100">Manage your organizational structure</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setSelectedTab('departments')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'departments'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Departments ({departments.length})
              </button>
              <button
                onClick={() => setSelectedTab('designations')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'designations'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Designations ({designations.length})
              </button>
              <button
                onClick={() => setSelectedTab('grades')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  selectedTab === 'grades'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Pay Grades ({payGrades.length})
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Departments Tab */}
            {selectedTab === 'departments' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-gray-900">Departments</h2>
                    <p className="text-sm text-gray-600">Organize your company into functional departments</p>
                  </div>
                  <Button variant="primary" icon={Plus} onClick={() => setShowDeptModal(true)}>
                    Add Department
                  </Button>
                </div>

                {departments.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">No departments added yet</p>
                    <Button variant="primary" icon={Plus} onClick={() => setShowDeptModal(true)}>
                      Add Your First Department
                    </Button>
                  </div>
                ) : (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Name</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Code</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Head</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {departments.map((dept) => (
                          <tr key={dept.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-900">{dept.name}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{dept.code}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{dept.headOfDepartment || '-'}</td>
                            <td className="px-4 py-3 text-right">
                              <button 
                                onClick={() => handleDeleteDepartment(dept.id)}
                                className="p-1 text-gray-600 hover:text-red-600"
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

            {/* Designations Tab */}
            {selectedTab === 'designations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-gray-900">Designations</h2>
                    <p className="text-sm text-gray-600">Define job roles and positions</p>
                  </div>
                  <Button variant="primary" icon={Plus} onClick={() => setShowDesignationModal(true)}>
                    Add Designation
                  </Button>
                </div>

                {designations.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">No designations added yet</p>
                    <Button variant="primary" icon={Plus} onClick={() => setShowDesignationModal(true)}>
                      Add Your First Designation
                    </Button>
                  </div>
                ) : (
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Title</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Code</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Department</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Level</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-700 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {designations.map((designation) => (
                          <tr key={designation.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-900">{designation.title}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{designation.code}</td>
                            <td className="px-4 py-3 text-sm text-gray-600">{designation.department}</td>
                            <td className="px-4 py-3"><Badge variant="default">{designation.level}</Badge></td>
                            <td className="px-4 py-3 text-right">
                              <button 
                                onClick={() => handleDeleteDesignation(designation.id)}
                                className="p-1 text-gray-600 hover:text-red-600"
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

            {/* Pay Grades Tab */}
            {selectedTab === 'grades' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-gray-900">Pay Grades</h2>
                    <p className="text-sm text-gray-600">Define salary bands and pay scales</p>
                  </div>
                  <Button variant="primary" icon={Plus} onClick={() => setShowGradeModal(true)}>
                    Add Pay Grade
                  </Button>
                </div>

                {payGrades.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">No pay grades added yet</p>
                    <Button variant="primary" icon={Plus} onClick={() => setShowGradeModal(true)}>
                      Add Your First Pay Grade
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {payGrades.map((grade) => (
                      <div key={grade.id} className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-gray-900 font-medium">{grade.grade}</h3>
                            <p className="text-sm text-gray-600">{grade.description}</p>
                          </div>
                          <button 
                            onClick={() => handleDeletePayGrade(grade.id)}
                            className="p-1 text-gray-600 hover:text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Min Salary:</span>
                            <span className="text-gray-900 font-medium">PKR {grade.minSalary.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Max Salary:</span>
                            <span className="text-gray-900 font-medium">PKR {grade.maxSalary.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <Button 
            type="button" 
            variant="secondary" 
            onClick={() => navigate('/setup/organization')}
          >
            Back to Previous Step
          </Button>
          
          <div className="flex gap-4">
            <Button variant="primary" icon={ArrowRight} onClick={handleContinue}>
              Save & Continue to Compensation Setup
            </Button>
          </div>
        </div>

        {/* Department Modal */}
        {showDeptModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Add Department</h3>
                <button onClick={() => setShowDeptModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Department Name *</label>
                  <input
                    type="text"
                    value={deptForm.name}
                    onChange={(e) => setDeptForm({...deptForm, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Engineering"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Department Code *</label>
                  <input
                    type="text"
                    value={deptForm.code}
                    onChange={(e) => setDeptForm({...deptForm, code: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., ENG"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Head of Department</label>
                  <input
                    type="text"
                    value={deptForm.headOfDepartment}
                    onChange={(e) => setDeptForm({...deptForm, headOfDepartment: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., CTO"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="secondary" fullWidth onClick={() => setShowDeptModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth 
                  onClick={handleAddDepartment}
                  disabled={!deptForm.name || !deptForm.code}
                >
                  Add Department
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Designation Modal */}
        {showDesignationModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Add Designation</h3>
                <button onClick={() => setShowDesignationModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Designation Title *</label>
                  <input
                    type="text"
                    value={designationForm.title}
                    onChange={(e) => setDesignationForm({...designationForm, title: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Senior Developer"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Code *</label>
                  <input
                    type="text"
                    value={designationForm.code}
                    onChange={(e) => setDesignationForm({...designationForm, code: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., SD"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Department *</label>
                  <select
                    value={designationForm.department}
                    onChange={(e) => setDesignationForm({...designationForm, department: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="">Select Department</option>
                    {departments.map(d => (
                      <option key={d.id} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Level *</label>
                  <select
                    value={designationForm.level}
                    onChange={(e) => setDesignationForm({...designationForm, level: e.target.value as any})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  >
                    <option value="executive">Executive</option>
                    <option value="senior-management">Senior Management</option>
                    <option value="senior">Senior</option>
                    <option value="mid-level">Mid-Level</option>
                    <option value="junior">Junior</option>
                    <option value="entry">Entry</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="secondary" fullWidth onClick={() => setShowDesignationModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth 
                  onClick={handleAddDesignation}
                  disabled={!designationForm.title || !designationForm.code || !designationForm.department}
                >
                  Add Designation
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Pay Grade Modal */}
        {showGradeModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Add Pay Grade</h3>
                <button onClick={() => setShowGradeModal(false)}>
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Grade Name *</label>
                  <input
                    type="text"
                    value={gradeForm.grade}
                    onChange={(e) => setGradeForm({...gradeForm, grade: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., Executive"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Description *</label>
                  <input
                    type="text"
                    value={gradeForm.description}
                    onChange={(e) => setGradeForm({...gradeForm, description: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., C-Level Executives"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Min Salary *</label>
                  <input
                    type="number"
                    value={gradeForm.minSalary}
                    onChange={(e) => setGradeForm({...gradeForm, minSalary: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., 100000"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Max Salary *</label>
                  <input
                    type="number"
                    value={gradeForm.maxSalary}
                    onChange={(e) => setGradeForm({...gradeForm, maxSalary: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="e.g., 300000"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button variant="secondary" fullWidth onClick={() => setShowGradeModal(false)}>
                  Cancel
                </Button>
                <Button 
                  variant="primary" 
                  fullWidth 
                  onClick={handleAddPayGrade}
                  disabled={!gradeForm.grade || !gradeForm.description || !gradeForm.minSalary || !gradeForm.maxSalary}
                >
                  Add Pay Grade
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}