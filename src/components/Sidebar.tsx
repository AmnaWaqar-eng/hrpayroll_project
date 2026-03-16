import { Link, useLocation } from 'react-router';
import { 
  LayoutDashboard, 
  Users, 
  Wallet, 
  FileText, 
  Settings,
  ChevronDown,
  Building2,
  Clock,
  Calendar,
  DollarSign,
  BarChart3,
  Shield,
  FileCheck,
  Briefcase
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  userRole: string;
}

export function Sidebar({ userRole }: SidebarProps) {
  const location = useLocation();
  const [hrExpanded, setHrExpanded] = useState(true);
  const [taxExpanded, setTaxExpanded] = useState(true);
  const [settingsExpanded, setSettingsExpanded] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (paths: string[]) => paths.some(path => location.pathname.startsWith(path));

  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen overflow-y-auto flex-shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <Building2 className="w-8 h-8 text-blue-600" />
          <div>
            <h1 className="text-gray-900">HRMS Pro</h1>
            <p className="text-xs text-gray-500">Tax & Payroll</p>
          </div>
        </div>

        <nav className="space-y-1">
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          {/* HR & Payroll Module */}
          {(userRole === 'admin' || userRole === 'hr') && (
            <div className="pt-4">
              <button
                onClick={() => setHrExpanded(!hrExpanded)}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition-colors ${
                  isParentActive(['/hr']) ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5" />
                  <span>HR & Payroll</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${hrExpanded ? 'rotate-180' : ''}`} />
              </button>
              
              {hrExpanded && (
                <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-4">
                  <Link
                    to="/hr/dashboard"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/dashboard') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    HR Dashboard
                  </Link>
                  <Link
                    to="/hr/employees"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/employees') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Employees
                  </Link>
                  <Link
                    to="/hr/attendance"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/attendance') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Attendance
                  </Link>
                  <Link
                    to="/hr/leaves"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/leaves') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Leave Management
                  </Link>
                  <Link
                    to="/hr/compensation"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/compensation') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Compensation Structure
                  </Link>
                  <Link
                    to="/hr/shifts"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/shifts') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Shifts & Overtime
                  </Link>
                  <Link
                    to="/hr/payroll/draft"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/payroll/draft') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Payroll Draft
                  </Link>
                  <Link
                    to="/hr/payroll/approval"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/payroll/approval') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Payroll Approval
                  </Link>
                  <Link
                    to="/hr/payslips"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/payslips') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Payslips
                  </Link>
                  <Link
                    to="/hr/reports"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/reports') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    HR Reports
                  </Link>
                  <Link
                    to="/hr/audit"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/hr/audit') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Audit Logs
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Tax & Compliance Module */}
          {(userRole === 'admin' || userRole === 'accountant') && (
            <div className="pt-4">
              <button
                onClick={() => setTaxExpanded(!taxExpanded)}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition-colors ${
                  isParentActive(['/tax']) ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <FileCheck className="w-5 h-5" />
                  <span>Tax & Compliance</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${taxExpanded ? 'rotate-180' : ''}`} />
              </button>
              
              {taxExpanded && (
                <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-4">
                  <Link
                    to="/tax/dashboard"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/dashboard') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tax Dashboard
                  </Link>
                  <Link
                    to="/tax/configuration"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/configuration') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tax Configuration
                  </Link>
                  <Link
                    to="/tax/product-mapping"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/product-mapping') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Product Tax Mapping
                  </Link>
                  <Link
                    to="/tax/payroll-tax"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/payroll-tax') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Payroll Tax
                  </Link>
                  <Link
                    to="/tax/sales-summary"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/sales-summary') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Sales Tax Summary
                  </Link>
                  <Link
                    to="/tax/monthly-report"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/monthly-report') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Monthly Tax Report
                  </Link>
                  <Link
                    to="/tax/payroll-report"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/payroll-report') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Payroll Tax Report
                  </Link>
                  <Link
                    to="/tax/annual-return"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/annual-return') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Annual Tax Return
                  </Link>
                  <Link
                    to="/tax/fbr-filing"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/fbr-filing') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    FBR Filing
                  </Link>
                  <Link
                    to="/tax/alerts"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/alerts') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tax Alerts
                  </Link>
                  <Link
                    to="/tax/compliance-history"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/compliance-history') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Compliance History
                  </Link>
                  <Link
                    to="/tax/audit"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/tax/audit') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Tax Audit Logs
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Employee Self-Service */}
          {userRole === 'employee' && (
            <Link
              to="/hr/self-service"
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive('/hr/self-service') ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>My Portal</span>
            </Link>
          )}

          {/* Settings */}
          {userRole === 'admin' && (
            <div className="pt-6 mt-6 border-t border-gray-200">
              <button
                onClick={() => setSettingsExpanded(!settingsExpanded)}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-lg transition-colors ${
                  isParentActive(['/settings']) ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${settingsExpanded ? 'rotate-180' : ''}`} />
              </button>
              
              {settingsExpanded && (
                <div className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-4">
                  <Link
                    to="/settings/roles"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/settings/roles') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Roles & Permissions
                  </Link>
                  <Link
                    to="/settings/system"
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive('/settings/system') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    System Settings
                  </Link>
                </div>
              )}
            </div>
          )}
        </nav>
      </div>
    </aside>
  );
}