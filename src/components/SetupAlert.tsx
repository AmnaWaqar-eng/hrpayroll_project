import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from './Button';

interface SetupAlertProps {
  message: string;
  setupLink: string;
  setupLabel: string;
}

export function SetupAlert({ message, setupLink, setupLabel }: SetupAlertProps) {
  return (
    <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-yellow-900 mb-1">
            Setup Required
          </h3>
          <p className="text-sm text-yellow-700 mb-3">
            {message}
          </p>
          <Link to={setupLink}>
            <Button variant="primary" size="sm">
              {setupLabel}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}