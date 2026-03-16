import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import Login from './screens/Login';
import MainDashboard from './screens/MainDashboard';
import UserProfile from './screens/UserProfile';
import NotificationsCenter from './screens/NotificationsCenter';
import AccessDenied from './screens/AccessDenied';

// Setup Screens
import SetupWizard from './screens/setup/SetupWizard';
import FirstTimeWelcome from './screens/setup/FirstTimeWelcome';
import OrganizationSetup from './screens/setup/OrganizationSetup';
import JobStructureSetup from './screens/setup/JobStructureSetup';
import PayrollPolicySetup from './screens/setup/PayrollPolicySetup';
import TaxConfigurationWelcome from './screens/setup/TaxConfigurationWelcome';

// HR & Payroll Screens
import HRDashboard from './screens/hr/HRDashboard';
import EmployeeList from './screens/hr/EmployeeList';
import AddEditEmployee from './screens/hr/AddEditEmployee';
import EmployeeProfile from './screens/hr/EmployeeProfile';
import AttendanceManagement from './screens/hr/AttendanceManagement';
import ShiftOvertimeSetup from './screens/hr/ShiftOvertimeSetup';
import LeaveManagement from './screens/hr/LeaveManagement';
import CompensationStructure from './screens/hr/CompensationStructure';
import PayrollDraft from './screens/hr/PayrollDraft';
import PayrollApproval from './screens/hr/PayrollApproval';
import PayslipViewer from './screens/hr/PayslipViewer';
import EmployeeSelfService from './screens/hr/EmployeeSelfService';
import HRReports from './screens/hr/HRReports';
import HRAuditLogs from './screens/hr/HRAuditLogs';

// Tax & Compliance Screens
import TaxDashboard from './screens/tax/TaxDashboard';
import TaxConfiguration from './screens/tax/TaxConfiguration';
import ProductTaxMapping from './screens/tax/ProductTaxMapping';
import PayrollTaxManagement from './screens/tax/PayrollTaxManagement';
import SalesTaxSummary from './screens/tax/SalesTaxSummary';
import MonthlyTaxReport from './screens/tax/MonthlyTaxReport';
import PayrollTaxReport from './screens/tax/PayrollTaxReport';
import AnnualTaxReturn from './screens/tax/AnnualTaxReturn';
import FBRFiling from './screens/tax/FBRFiling';
import TaxAlerts from './screens/tax/TaxAlerts';
import TaxAuditLogs from './screens/tax/TaxAuditLogs';
import ComplianceHistory from './screens/tax/ComplianceHistory';

// System Screens
import RolePermissions from './screens/RolePermissions';
import SystemSettings from './screens/SystemSettings';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'hr' | 'employee' | 'accountant'>('admin');
  const [isSetupComplete, setIsSetupComplete] = useState(true); // Set to false for first-time setup

  const handleLogin = (role: 'admin' | 'hr' | 'employee' | 'accountant') => {
    setIsAuthenticated(true);
    setUserRole(role);
  };

  const handleSetupComplete = () => {
    setIsSetupComplete(true);
  };

  return (
    <Router>
      <Routes>
        {/* Login Route - Always accessible */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          } 
        />
        
        {isAuthenticated ? (
          <>
            {/* Setup Wizard Routes */}
            <Route path="/setup" element={<SetupWizard onComplete={handleSetupComplete} />} />
            <Route path="/setup/welcome" element={<FirstTimeWelcome />} />
            <Route path="/setup/organization" element={<OrganizationSetup />} />
            <Route path="/setup/job-structure" element={<JobStructureSetup />} />
            <Route path="/setup/payroll-policy" element={<PayrollPolicySetup />} />
            <Route path="/setup/tax-welcome" element={<TaxConfigurationWelcome />} />
            
            {/* Main Routes */}
            <Route path="/" element={<MainDashboard userRole={userRole} />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/notifications" element={<NotificationsCenter />} />
            <Route path="/access-denied" element={<AccessDenied />} />
            
            {/* HR & Payroll Routes */}
            <Route path="/hr/dashboard" element={<HRDashboard />} />
            <Route path="/hr/employees" element={<EmployeeList />} />
            <Route path="/hr/employees/add" element={<AddEditEmployee />} />
            <Route path="/hr/employees/edit/:id" element={<AddEditEmployee />} />
            <Route path="/hr/employees/:id" element={<EmployeeProfile />} />
            <Route path="/hr/attendance" element={<AttendanceManagement />} />
            <Route path="/hr/shifts" element={<ShiftOvertimeSetup />} />
            <Route path="/hr/leaves" element={<LeaveManagement />} />
            <Route path="/hr/compensation" element={<CompensationStructure />} />
            <Route path="/hr/payroll/draft" element={<PayrollDraft />} />
            <Route path="/hr/payroll/approval" element={<PayrollApproval />} />
            <Route path="/hr/payslips" element={<PayslipViewer />} />
            <Route path="/hr/self-service" element={<EmployeeSelfService />} />
            <Route path="/hr/reports" element={<HRReports />} />
            <Route path="/hr/audit" element={<HRAuditLogs />} />
            
            {/* Tax & Compliance Routes */}
            <Route path="/tax/dashboard" element={<TaxDashboard />} />
            <Route path="/tax/configuration" element={<TaxConfiguration />} />
            <Route path="/tax/product-mapping" element={<ProductTaxMapping />} />
            <Route path="/tax/payroll-tax" element={<PayrollTaxManagement />} />
            <Route path="/tax/sales-summary" element={<SalesTaxSummary />} />
            <Route path="/tax/monthly-report" element={<MonthlyTaxReport />} />
            <Route path="/tax/payroll-report" element={<PayrollTaxReport />} />
            <Route path="/tax/annual-return" element={<AnnualTaxReturn />} />
            <Route path="/tax/fbr-filing" element={<FBRFiling />} />
            <Route path="/tax/alerts" element={<TaxAlerts />} />
            <Route path="/tax/audit" element={<TaxAuditLogs />} />
            <Route path="/tax/compliance-history" element={<ComplianceHistory />} />
            
            {/* System Routes */}
            <Route path="/settings/roles" element={<RolePermissions />} />
            <Route path="/settings/system" element={<SystemSettings />} />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          /* Not authenticated - redirect everything to login */
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;