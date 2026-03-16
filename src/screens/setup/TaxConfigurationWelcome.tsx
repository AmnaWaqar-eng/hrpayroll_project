import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FileText, Building2, Code, Factory, ShoppingCart, Briefcase, Users, ArrowRight, Info, CheckCircle2, Sparkles, AlertTriangle, Shield, Calculator, Globe } from 'lucide-react';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';

interface TaxTemplate {
  id: string;
  name: string;
  jurisdiction: string;
  icon: any;
  color: string;
  description: string;
  features: string[];
  taxSlabs: {
    from: number;
    to: number | null;
    rate: number;
  }[];
  otherSettings: {
    providentFund: number;
    eobi: number;
    professionalTax: number;
    gstStandard: number;
  };
}

const taxTemplates: TaxTemplate[] = [
  {
    id: 'pakistan-standard',
    name: 'Pakistan - Standard (2024)',
    jurisdiction: 'Pakistan - FBR',
    icon: Globe,
    color: 'blue',
    description: 'Pakistan tax year 2024 with FBR income tax slabs and standard rates',
    features: ['Income Tax Slabs', 'Provident Fund (10%)', 'EOBI', 'Professional Tax', 'GST/Sales Tax'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 5 },
      { from: 1200001, to: 2400000, rate: 10 },
      { from: 2400001, to: 3600000, rate: 15 },
      { from: 3600001, to: 6000000, rate: 20 },
      { from: 6000001, to: null, rate: 25 }
    ],
    otherSettings: {
      providentFund: 10,
      eobi: 1500,
      professionalTax: 200,
      gstStandard: 18
    }
  },
  {
    id: 'pakistan-government',
    name: 'Pakistan - Government Sector',
    jurisdiction: 'Pakistan - Public Sector',
    icon: Building2,
    color: 'indigo',
    description: 'Government employees with GP Fund and pension deductions',
    features: ['Income Tax Slabs', 'GP Fund (10%)', 'Pension Contribution', 'Group Insurance', 'No EOBI'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 5 },
      { from: 1200001, to: 2400000, rate: 10 },
      { from: 2400001, to: 3600000, rate: 15 },
      { from: 3600001, to: 6000000, rate: 20 },
      { from: 6000001, to: null, rate: 25 }
    ],
    otherSettings: {
      providentFund: 10, // GP Fund
      eobi: 0, // Government employees don't pay EOBI
      professionalTax: 0,
      gstStandard: 18
    }
  },
  {
    id: 'pakistan-it-export',
    name: 'Pakistan - IT/Software Export',
    jurisdiction: 'Pakistan - IT Sector',
    icon: Code,
    color: 'purple',
    description: 'IT companies with export tax exemptions and special rates',
    features: ['Reduced Tax Rates', 'Export Exemptions', 'IT Allowances', 'Provident Fund', 'EOBI'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 0.75 }, // Reduced for IT
      { from: 1200001, to: 2400000, rate: 1.5 }, // Reduced for IT
      { from: 2400001, to: 3600000, rate: 2.5 },
      { from: 3600001, to: 6000000, rate: 3.5 },
      { from: 6000001, to: null, rate: 4 } // Reduced for IT
    ],
    otherSettings: {
      providentFund: 10,
      eobi: 1500,
      professionalTax: 0,
      gstStandard: 0 // IT exports are GST exempt
    }
  },
  {
    id: 'pakistan-manufacturing',
    name: 'Pakistan - Manufacturing',
    jurisdiction: 'Pakistan - Industrial',
    icon: Factory,
    color: 'orange',
    description: 'Manufacturing sector with EOBI, WWF, and industry-specific taxes',
    features: ['Standard Tax Slabs', 'EOBI Mandatory', 'WWF Contribution', 'Sales Tax on Goods', 'Provident Fund'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 5 },
      { from: 1200001, to: 2400000, rate: 10 },
      { from: 2400001, to: 3600000, rate: 15 },
      { from: 3600001, to: 6000000, rate: 20 },
      { from: 6000001, to: null, rate: 25 }
    ],
    otherSettings: {
      providentFund: 10,
      eobi: 1500,
      professionalTax: 200,
      gstStandard: 18
    }
  },
  {
    id: 'pakistan-retail',
    name: 'Pakistan - Retail/Trading',
    jurisdiction: 'Pakistan - Retail',
    icon: ShoppingCart,
    color: 'green',
    description: 'Retail businesses with sales tax collection and standard deductions',
    features: ['Income Tax', 'Sales Tax Collection', 'Withholding Tax', 'Provident Fund', 'EOBI'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 5 },
      { from: 1200001, to: 2400000, rate: 10 },
      { from: 2400001, to: 3600000, rate: 15 },
      { from: 3600001, to: 6000000, rate: 20 },
      { from: 6000001, to: null, rate: 25 }
    ],
    otherSettings: {
      providentFund: 8, // Often lower in retail
      eobi: 1500,
      professionalTax: 200,
      gstStandard: 18
    }
  },
  {
    id: 'pakistan-sme',
    name: 'Pakistan - SME Simplified',
    jurisdiction: 'Pakistan - Small Business',
    icon: Users,
    color: 'pink',
    description: 'Simplified tax structure for small and medium enterprises',
    features: ['Standard Tax Slabs', 'Optional Provident Fund', 'EOBI for 10+ Employees', 'Sales Tax if Registered'],
    taxSlabs: [
      { from: 0, to: 600000, rate: 0 },
      { from: 600001, to: 1200000, rate: 5 },
      { from: 1200001, to: 2400000, rate: 10 },
      { from: 2400001, to: 3600000, rate: 15 },
      { from: 3600001, to: 6000000, rate: 20 },
      { from: 6000001, to: null, rate: 25 }
    ],
    otherSettings: {
      providentFund: 0, // Optional for SMEs
      eobi: 1500,
      professionalTax: 0,
      gstStandard: 18
    }
  },
];

export default function TaxConfigurationWelcome() {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [showTemplateDetails, setShowTemplateDetails] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedTemplate === 'scratch') {
      // Navigate to tax configuration screen without template
      navigate('/tax/configuration?setup=true&mode=scratch');
    } else if (selectedTemplate) {
      // Navigate to tax configuration screen with selected template
      navigate(`/tax/configuration?setup=true&template=${selectedTemplate}`);
    }
  };

  const handleSkip = () => {
    // Skip to next step
    navigate('/setup?step=5');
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
    <div className="min-h-screen bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#00BCD4] rounded-xl mb-4 shadow-lg">
            <FileText className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">Tax Configuration Setup</h1>
          <p className="text-xl text-gray-600 mb-2">
            Configure tax rules, slabs, and compliance settings for your organization
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Step 3 of 4 • Choose your tax jurisdiction template</span>
          </div>
        </div>

        {/* Why This Matters */}
        <div className="mb-10 p-6 bg-white border border-[#00BCD4] rounded-lg shadow-sm">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#E0F7FA] rounded-lg">
              <Shield className="w-6 h-6 text-[#00BCD4]" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 mb-2">Why Configure Tax Settings?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Automatic Tax Calculation:</span> System auto-calculates income tax, provident fund, and deductions
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Compliance Ready:</span> Stay compliant with FBR and local tax regulations
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Accurate Payroll:</span> Ensure correct tax withholding and reporting on payslips
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mb-8 p-5 bg-amber-50 border-l-4 border-amber-500 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-amber-900 mb-1">
                Tax Rates Change Annually
              </h4>
              <p className="text-sm text-amber-800">
                These templates use 2024 tax rates. You can always update tax slabs when the government announces new rates each fiscal year. 
                Always verify rates with FBR or your tax consultant.
              </p>
            </div>
          </div>
        </div>

        {/* Template Selection */}
        <div className="mb-8">
          <h2 className="text-gray-900 mb-4">Choose Your Tax Jurisdiction Template</h2>
          <p className="text-gray-600 mb-6">
            Select a template that matches your organization's tax jurisdiction and business type. All rates can be customized later.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {taxTemplates.map((template) => {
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

                    <h3 className="text-gray-900 mb-1">{template.name}</h3>
                    <p className="text-xs text-gray-500 mb-3">{template.jurisdiction}</p>
                    <p className="text-sm text-gray-600 mb-4">{template.description}</p>

                    <div className="space-y-1.5 mb-4">
                      {template.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.text.replace('text-', 'bg-')}`} />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">
                        {template.taxSlabs.length} tax slabs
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
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                        <Calculator className="w-4 h-4" />
                        Tax Slab Structure
                      </h4>
                      <div className="space-y-2 mb-4">
                        {template.taxSlabs.map((slab, idx) => (
                          <div key={idx} className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
                            <div className="text-xs text-gray-600">
                              PKR {slab.from.toLocaleString()} - {slab.to ? `PKR ${slab.to.toLocaleString()}` : 'Above'}
                            </div>
                            <div className="text-sm font-medium text-gray-900">
                              {slab.rate}%
                            </div>
                          </div>
                        ))}
                      </div>

                      <h4 className="font-medium text-gray-900 mb-3">Other Settings</h4>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-gray-600">Provident Fund:</span>
                          <div className="font-medium text-gray-900">{template.otherSettings.providentFund}%</div>
                        </div>
                        <div>
                          <span className="text-gray-600">EOBI:</span>
                          <div className="font-medium text-gray-900">PKR {template.otherSettings.eobi}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">Professional Tax:</span>
                          <div className="font-medium text-gray-900">PKR {template.otherSettings.professionalTax}</div>
                        </div>
                        <div>
                          <span className="text-gray-600">GST/Sales Tax:</span>
                          <div className="font-medium text-gray-900">{template.otherSettings.gstStandard}%</div>
                        </div>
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
                <p className="text-gray-600 mb-2">
                  Create custom tax rules and slabs for unique business requirements or non-Pakistan jurisdictions
                </p>
                <p className="text-sm text-gray-500">
                  Best for: International companies, special tax zones, or unique tax arrangements
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate('/setup?step=3')}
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
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <span className="font-medium">Need help choosing?</span> If you're unsure, select the "Pakistan - Standard" template. 
              It includes the most common tax settings and can be customized for most businesses. You can always modify or update 
              tax rates later in Tax Configuration settings.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}