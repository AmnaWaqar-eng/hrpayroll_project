import { useNavigate } from 'react-router';
import { Button } from '../../components/Button';
import { 
  Building2, 
  Users, 
  DollarSign, 
  FileText, 
  Settings, 
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Globe,
  Zap
} from 'lucide-react';

export default function FirstTimeWelcome() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Building2,
      title: 'Organization Profile',
      description: 'Configure your company details, industry type, and tax jurisdiction',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Job Structure',
      description: 'Define departments, designations, and organizational hierarchy',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: DollarSign,
      title: 'Compensation Setup',
      description: 'Set up pay scales, allowances, and salary structures',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: FileText,
      title: 'Tax Configuration',
      description: 'Configure tax rules, slabs, and compliance settings',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Settings,
      title: 'Payroll Policies',
      description: 'Define salary cycles, deductions, and employee benefits',
      color: 'from-teal-500 to-teal-600'
    }
  ];

  const benefits = [
    {
      icon: Globe,
      title: 'Multi-Industry Support',
      description: 'Works for government, private, retail, manufacturing, and SMEs'
    },
    {
      icon: Shield,
      title: 'Compliance Ready',
      description: 'Automatic tax calculations based on your jurisdiction'
    },
    {
      icon: Zap,
      title: 'Time Saving',
      description: 'Auto-fill salaries based on designation and grade'
    }
  ];

  const handleGetStarted = () => {
    navigate('/setup');
  };

  const handleSkipSetup = () => {
    if (window.confirm('Are you sure you want to skip the setup wizard?\n\nSkipping setup means you\'ll need to configure settings manually later, and some features may not work correctly until setup is complete.')) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-gray-900 mb-4">
            Welcome to Your HRMS System! 🎉
          </h1>
          
          <p className="text-xl text-gray-600 mb-3 max-w-3xl mx-auto">
            Let's configure your Human Resource Management System to perfectly match your organization's needs
          </p>
          
          <p className="text-gray-500 max-w-2xl mx-auto">
            This setup wizard will guide you through 5 simple steps to customize the system for your 
            business - whether you're a government office, private company, retail store, factory, or SME.
          </p>
        </div>

        {/* Setup Steps Preview */}
        <div className="mb-16">
          <h2 className="text-gray-900 text-center mb-8">What We'll Configure Together</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={index}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all group"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-md`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div className="mb-2 text-sm font-medium text-gray-400">
                      Step {index + 1}
                    </div>
                    
                    <h3 className="text-gray-900 font-medium mb-2">
                      {feature.title}
                    </h3>
                    
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mb-16">
          <h2 className="text-gray-900 text-center mb-8">Why Complete the Setup?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div 
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-600 rounded-lg flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-gray-900 font-medium mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Industry Examples */}
        <div className="mb-16 bg-white rounded-xl border border-gray-200 p-8">
          <h2 className="text-gray-900 text-center mb-6">Works for Every Industry</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="text-4xl mb-3">🏛️</div>
              <h3 className="font-medium text-gray-900 mb-2">Government Office</h3>
              <p className="text-sm text-gray-600">BPS scales, government policies</p>
            </div>
            
            <div className="text-center p-4">
              <div className="text-4xl mb-3">🏢</div>
              <h3 className="font-medium text-gray-900 mb-2">Private Company</h3>
              <p className="text-sm text-gray-600">Corporate structure, executive levels</p>
            </div>
            
            <div className="text-center p-4">
              <div className="text-4xl mb-3">🏭</div>
              <h3 className="font-medium text-gray-900 mb-2">Manufacturing</h3>
              <p className="text-sm text-gray-600">Supervisors, operators, shift workers</p>
            </div>
            
            <div className="text-center p-4">
              <div className="text-4xl mb-3">🏪</div>
              <h3 className="font-medium text-gray-900 mb-2">Retail Store</h3>
              <p className="text-sm text-gray-600">Managers, cashiers, associates</p>
            </div>
          </div>
        </div>

        {/* Time Estimate */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-50 border border-green-200 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-900">
              Estimated time: 10-15 minutes
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col items-center gap-4">
          <Button
            variant="primary"
            icon={ArrowRight}
            onClick={handleGetStarted}
            className="px-8 py-3 text-lg"
          >
            Let's Get Started with Setup
          </Button>
          
          <button
            onClick={handleSkipSetup}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Skip setup for now (not recommended)
          </button>
        </div>

        {/* Footer Info */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-1">5</div>
              <div className="text-sm text-gray-600">Simple Steps</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600 mb-1">100%</div>
              <div className="text-sm text-gray-600">Customizable</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600 mb-1">32</div>
              <div className="text-sm text-gray-600">Total Features</div>
            </div>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">
                Don't Worry - You Can Change Everything Later
              </h4>
              <p className="text-sm text-blue-700">
                All settings configured during setup can be modified later from the System Settings menu. 
                You can add, edit, or remove departments, designations, and policies at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}