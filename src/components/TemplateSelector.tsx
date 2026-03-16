import { Check } from 'lucide-react';
import { industryTemplates, blankTemplate, IndustryTemplate } from '../data/industryTemplates';

interface TemplateSelectorProps {
  onSelectTemplate: (template: IndustryTemplate) => void;
  onSkip: () => void;
}

export function TemplateSelector({ onSelectTemplate, onSkip }: TemplateSelectorProps) {
  const allTemplates = [...industryTemplates, blankTemplate];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-8">
      <div className="text-center mb-8">
        <h2 className="text-gray-900 mb-3">Choose Your Industry Template</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Select a pre-configured template for your industry to get started quickly, 
          or start from scratch to create a fully custom structure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {allTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className="bg-white rounded-lg border-2 border-gray-200 p-6 hover:border-blue-500 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-4xl">{template.icon}</div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            <h3 className="text-gray-900 font-medium mb-2">{template.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{template.description}</p>

            <div className="space-y-1 text-xs text-gray-500">
              {template.departments.length > 0 && (
                <div>✓ {template.departments.length} departments</div>
              )}
              {template.designations.length > 0 && (
                <div>✓ {template.designations.length} designations</div>
              )}
              {template.payGrades.length > 0 && (
                <div>✓ {template.payGrades.length} pay grades</div>
              )}
              {template.id === 'blank' && (
                <div>✓ Full customization</div>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={onSkip}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Skip and configure manually
        </button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700 text-center">
          💡 <strong>Tip:</strong> You can edit, add, or remove any items from the template after selecting it.
        </p>
      </div>
    </div>
  );
}
