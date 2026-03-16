import { useState } from 'react';
import { useNavigate } from 'react-router';
import { DollarSign, Building2, Code, Factory, ShoppingCart, Briefcase, Users, ArrowRight, Info, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface CompensationTemplate {
  id: string;
  name: string;
  industry: string;
  icon: any;
  color: string;
  description: string;
  structures: {
    designation: string;
    payGrade: string;
    baseSalary: number;
    allowances: number;
  }[];
}

const compensationTemplates: CompensationTemplate[] = [
  {
    id: 'government',
    name: 'Government / Public Sector',
    industry: 'Government',
    icon: Building2,
    color: 'blue',
    description: 'BPS scale-based compensation with standardized allowances',
    structures: [
      { designation: 'BPS-17 Officer', payGrade: 'BPS-17', baseSalary: 95000, allowances: 35000 },
      { designation: 'BPS-18 Officer', payGrade: 'BPS-18', baseSalary: 120000, allowances: 45000 },
      { designation: 'BPS-19 Officer', payGrade: 'BPS-19', baseSalary: 150000, allowances: 55000 },
      { designation: 'BPS-20 Officer', payGrade: 'BPS-20', baseSalary: 200000, allowances: 70000 },
    ]
  },
  {
    id: 'it-company',
    name: 'IT / Software Company',
    industry: 'Information Technology',
    icon: Code,
    color: 'purple',
    description: 'Tech roles with competitive salaries and performance bonuses',
    structures: [
      { designation: 'Chief Technology Officer', payGrade: 'Executive', baseSalary: 500000, allowances: 100000 },
      { designation: 'Engineering Manager', payGrade: 'Senior Management', baseSalary: 250000, allowances: 60000 },
      { designation: 'Senior Software Engineer', payGrade: 'Senior', baseSalary: 150000, allowances: 40000 },
      { designation: 'Software Engineer', payGrade: 'Mid-Level', baseSalary: 90000, allowances: 25000 },
      { designation: 'Junior Developer', payGrade: 'Junior', baseSalary: 50000, allowances: 15000 },
    ]
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing / Factory',
    industry: 'Manufacturing',
    icon: Factory,
    color: 'orange',
    description: 'Production-focused roles with shift allowances and overtime',
    structures: [
      { designation: 'Production Manager', payGrade: 'Management', baseSalary: 120000, allowances: 30000 },
      { designation: 'Supervisor', payGrade: 'Supervisor', baseSalary: 70000, allowances: 20000 },
      { designation: 'Senior Operator', payGrade: 'Skilled', baseSalary: 50000, allowances: 15000 },
      { designation: 'Operator', payGrade: 'Semi-Skilled', baseSalary: 35000, allowances: 10000 },
      { designation: 'Helper', payGrade: 'Unskilled', baseSalary: 25000, allowances: 7000 },
    ]
  },
  {
    id: 'retail',
    name: 'Retail / Store',
    industry: 'Retail',
    icon: ShoppingCart,
    color: 'green',
    description: 'Store operations with sales commissions and shift premiums',
    structures: [
      { designation: 'Store Manager', payGrade: 'Management', baseSalary: 80000, allowances: 20000 },
      { designation: 'Assistant Manager', payGrade: 'Mid-Level', baseSalary: 55000, allowances: 15000 },
      { designation: 'Cashier', payGrade: 'Staff', baseSalary: 35000, allowances: 8000 },
      { designation: 'Sales Associate', payGrade: 'Staff', baseSalary: 32000, allowances: 8000 },
      { designation: 'Stock Clerk', payGrade: 'Entry-Level', baseSalary: 28000, allowances: 7000 },
    ]
  },
  {
    id: 'services',
    name: 'Services / Consulting',
    industry: 'Professional Services',
    icon: Briefcase,
    color: 'indigo',
    description: 'Consultant roles with billable hours and project bonuses',
    structures: [
      { designation: 'Principal Consultant', payGrade: 'Executive', baseSalary: 400000, allowances: 80000 },
      { designation: 'Senior Consultant', payGrade: 'Senior', baseSalary: 180000, allowances: 45000 },
      { designation: 'Consultant', payGrade: 'Mid-Level', baseSalary: 100000, allowances: 25000 },
      { designation: 'Associate Consultant', payGrade: 'Junior', baseSalary: 60000, allowances: 15000 },
    ]
  },
  {
    id: 'sme',
    name: 'SME / Small Business',
    industry: 'Small & Medium Enterprise',
    icon: Users,
    color: 'pink',
    description: 'Flexible structure for small teams with multi-role responsibilities',
    structures: [
      { designation: 'General Manager', payGrade: 'Management', baseSalary: 100000, allowances: 25000 },
      { designation: 'Department Head', payGrade: 'Senior', baseSalary: 70000, allowances: 18000 },
      { designation: 'Officer', payGrade: 'Mid-Level', baseSalary: 45000, allowances: 12000 },
      { designation: 'Assistant', payGrade: 'Entry-Level', baseSalary: 30000, allowances: 8000 },
    ]
  },
];

export default function CompensationSetupWelcome() {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showTemplateDetails, setShowTemplateDetails] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedTemplate === 'scratch') {
      // Navigate to compensation screen without template
      navigate('/hr/compensation?setup=true&mode=scratch');
    } else if (selectedTemplate) {
      // Navigate to compensation screen with selected template
      navigate(`/hr/compensation?setup=true&template=${selectedTemplate}`);
    }
  };

  const handleSkip = () => {
    // Skip to next step
    navigate('/setup?step=4');
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; hover: string }> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-500', hover: 'hover:bg-blue-100' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-500', hover: 'hover:bg-purple-100' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-500', hover: 'hover:bg-orange-100' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-500', hover: 'hover:bg-green-100' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-500', hover: 'hover:bg-indigo-100' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-500', hover: 'hover:bg-pink-100' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl mb-4">
            <DollarSign className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-gray-900 mb-3">Compensation Structure Setup</h1>
          <p className="text-xl text-gray-600 mb-2">
            Configure salary packages, allowances, and benefits for your organization
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Step 3 of 5 • Choose a template or start from scratch</span>
          </div>
        </div>

        {/* Why This Matters */}
        <div className="mb-10 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Info className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">Why Configure Compensation Structures?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Standardized Salaries:</span> Ensure fair and consistent pay across designations
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Auto-Fill on Hiring:</span> When adding employees, salary fields populate automatically
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Payroll Accuracy:</span> Reduce errors by pre-defining compensation components
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Choose Your Industry Template</h2>
          <p className="text-gray-600 mb-6">
            Select a template that matches your organization type. You can customize everything later.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {compensationTemplates.map((template) => {
              const TemplateIcon = template.icon;
              const isSelected = selectedTemplate === template.id;
              const colors = getColorClasses(template.color);
              const isExpanded = showTemplateDetails === template.id;

              return (
                <div key={template.id} className="flex flex-col">
                  <div
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all flex-1 ${
                      isSelected
                        ? `${colors.border} shadow-lg`
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 ${colors.bg} rounded-lg`}>
                        <TemplateIcon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>

                    <h3 className="text-gray-900 mb-2">{template.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{template.description}</p>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">
                        {template.structures.length} roles
                      </Badge>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowTemplateDetails(isExpanded ? null : template.id);
                        }}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        {isExpanded ? 'Hide' : 'Preview'}
                      </button>
                    </div>
                  </div>

                  {/* Template Details Dropdown */}
                  {isExpanded && (
                    <div className="mt-2 bg-white border border-gray-200 rounded-lg p-4 text-sm">
                      <h4 className="font-medium text-gray-900 mb-3">Included Roles:</h4>
                      <div className="space-y-2">
                        {template.structures.map((structure, idx) => (
                          <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                            <div>
                              <div className="text-gray-900">{structure.designation}</div>
                              <div className="text-xs text-gray-500">{structure.payGrade}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-gray-900 font-medium">
                                PKR {(structure.baseSalary + structure.allowances).toLocaleString()}
                              </div>
                              <div className="text-xs text-gray-500">
                                Base: {structure.baseSalary.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Start from Scratch Option */}
        <div className="mb-10">
          <div
            onClick={() => setSelectedTemplate('scratch')}
            className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all ${
              selectedTemplate === 'scratch'
                ? 'border-gray-800 shadow-lg'
                : 'border-gray-300 hover:border-gray-400 hover:shadow-md'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-100 rounded-lg">
                <Sparkles className="w-6 h-6 text-gray-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-gray-900">Start from Scratch</h3>
                  {selectedTemplate === 'scratch' && (
                    <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
                <p className="text-gray-600">
                  Create custom compensation structures tailored to your unique organization needs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleSkip}
            className="text-gray-600 hover:text-gray-800 font-medium"
          >
            ← Back to Setup Wizard
          </button>

          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={handleSkip}
            >
              Skip This Step (Not Recommended)
            </Button>
            <Button
              variant="primary"
              onClick={handleContinue}
              disabled={!selectedTemplate}
            >
              Continue to Configuration
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <span className="font-medium">Don't worry about perfection!</span> You can always add, edit, or delete 
              compensation structures later. Templates are just a starting point to save you time.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
