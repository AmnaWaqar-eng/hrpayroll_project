import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle2, Circle, Building2, Users, DollarSign, FileText, Settings as SettingsIcon, Info } from 'lucide-react';
import { Button } from '../../components/Button';

interface SetupWizardProps {
  onComplete: () => void;
}

export default function SetupWizard({ onComplete }: SetupWizardProps) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { 
      number: 1, 
      title: 'Organization Setup', 
      description: 'Company profile and business information',
      icon: Building2,
      route: '/setup/organization'
    },
    { 
      number: 2, 
      title: 'Job Structure & Compensation', 
      description: 'Departments, roles, pay grades, and compensation packages',
      icon: Users,
      route: '/setup/job-structure'
    },
    { 
      number: 3, 
      title: 'Tax Configuration', 
      description: 'Set up tax rules and compliance settings',
      icon: FileText,
      route: '/setup/tax-welcome'
    },
    { 
      number: 4, 
      title: 'Payroll Policies', 
      description: 'Define payroll cycles and policies',
      icon: SettingsIcon,
      route: '/setup/payroll-policy'
    },
  ];

  const handleStepClick = (stepNumber: number) => {
    setCurrentStep(stepNumber);
    navigate(steps[stepNumber - 1].route);
  };

  const handleFinishSetup = () => {
    // Mark setup as complete
    alert('System setup completed successfully! 🎉\n\nYou can now start using the HRMS.');
    onComplete();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-gray-900 mb-3">Welcome to HR-Payroll-Tax System Setup</h1>
          <p className="text-xl text-gray-600 mb-2">
            Let's configure your system for your organization
          </p>
          <p className="text-gray-500">
            Complete all steps to start using the system effectively
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = step.number < currentStep;
              const isCurrent = step.number === currentStep;
              
              return (
                <div key={step.number} className="flex-1 flex items-center">
                  <div className="flex flex-col items-center flex-1">
                    {/* Circle */}
                    <button
                      onClick={() => handleStepClick(step.number)}
                      className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-all ${
                        isCompleted
                          ? 'bg-green-500 text-white'
                          : isCurrent
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-500'
                      } ${isCurrent ? 'ring-4 ring-blue-200' : ''}`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-7 h-7" />
                      ) : (
                        <StepIcon className="w-7 h-7" />
                      )}
                    </button>
                    
                    {/* Label */}
                    <div className="text-center">
                      <div className={`text-sm font-medium ${
                        isCurrent ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                      }`}>
                        Step {step.number}
                      </div>
                      <div className={`text-xs ${
                        isCurrent ? 'text-gray-900' : 'text-gray-600'
                      }`}>
                        {step.title}
                      </div>
                    </div>
                  </div>
                  
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className={`h-0.5 flex-1 mx-2 mb-8 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {steps.map((step) => {
            const StepIcon = step.icon;
            const isCompleted = step.number < currentStep;
            const isCurrent = step.number === currentStep;
            
            return (
              <div
                key={step.number}
                onClick={() => handleStepClick(step.number)}
                className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all hover:shadow-lg ${
                  isCompleted
                    ? 'border-green-500 bg-green-50'
                    : isCurrent
                    ? 'border-blue-600 shadow-md'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : isCurrent
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    <StepIcon className="w-6 h-6" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-gray-900 text-lg">{step.title}</h3>
                      {isCompleted && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {step.description}
                    </p>
                    
                    <div className={`text-sm font-medium ${
                      isCompleted
                        ? 'text-green-600'
                        : isCurrent
                        ? 'text-blue-600'
                        : 'text-gray-500'
                    }`}>
                      {isCompleted ? 'Completed ✓' : isCurrent ? 'In Progress...' : 'Not Started'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          {currentStep > 1 && (
            <Button
              variant="secondary"
              onClick={() => handleStepClick(currentStep - 1)}
            >
              Previous Step
            </Button>
          )}
          
          {currentStep < steps.length ? (
            <Button
              variant="primary"
              onClick={() => handleStepClick(currentStep + 1)}
            >
              Continue to Next Step
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleFinishSetup}
            >
              Complete Setup & Start Using System
            </Button>
          )}
        </div>

        {/* Helper Text */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-1">
                Why This Setup is Important
              </h4>
              <p className="text-sm text-blue-700">
                This configuration wizard helps customize the HRMS for your specific organization needs. 
                Whether you're a government office (BPS scales), private company, retail store, software house, 
                factory, or SME - the system adapts to your business category, industry, and tax jurisdiction.
              </p>
            </div>
          </div>
        </div>

        {/* Skip Setup (Optional) */}
        <div className="mt-6 text-center">
          <button
            onClick={handleFinishSetup}
            className="text-sm text-gray-500 hover:text-gray-700 underline"
          >
            Skip setup and use default configuration (not recommended)
          </button>
        </div>
      </div>
    </div>
  );
}