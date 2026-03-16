import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Save, CheckCircle, Settings as SettingsIcon, Info } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { payrollPolicy } from '../../data/mockData';

export default function PayrollPolicySetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    salaryCycle: payrollPolicy.salaryCycle,
    paymentDate: payrollPolicy.paymentDate.toString(),
    overtimePolicy: payrollPolicy.overtimePolicy,
    defaultOvertimeRate: payrollPolicy.defaultOvertimeRate.toString(),
    lateDeductionEnabled: payrollPolicy.lateDeductionEnabled,
    lateDeductionRate: payrollPolicy.lateDeductionRate.toString(),
    absentDeductionEnabled: payrollPolicy.absentDeductionEnabled,
    absentDeductionRate: payrollPolicy.absentDeductionRate.toString(),
    workingDaysPerMonth: payrollPolicy.workingDaysPerMonth.toString(),
    workingHoursPerDay: payrollPolicy.workingHoursPerDay.toString(),
    weekendDays: payrollPolicy.weekendDays,
    probationPeriod: payrollPolicy.probationPeriod.toString(),
    noticePeriod: payrollPolicy.noticePeriod.toString(),
    gratuityEnabled: payrollPolicy.gratuityEnabled,
    gratuityYearsRequired: payrollPolicy.gratuityYearsRequired.toString(),
    providentFundEnabled: payrollPolicy.providentFundEnabled,
    providentFundEmployeePercentage: payrollPolicy.providentFundEmployeePercentage.toString(),
    providentFundEmployerPercentage: payrollPolicy.providentFundEmployerPercentage.toString(),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleWeekendChange = (day: string) => {
    setFormData(prev => ({
      ...prev,
      weekendDays: prev.weekendDays.includes(day)
        ? prev.weekendDays.filter(d => d !== day)
        : [...prev.weekendDays, day]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payroll policy data:', formData);
    alert('🎉 System Setup Completed Successfully!\n\nYour HRMS is now configured and ready to use.');
    navigate('/');
  };

  return (
    <Layout userRole="admin">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-1">Payroll Policy Setup</h1>
          <p className="text-gray-600">Configure payroll cycles, deductions, and benefits</p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-blue-900 mb-1">
                Step 4 of 4 - Final Setup Step
              </h3>
              <p className="text-sm text-blue-700">
                Define your organization's payroll policies including salary cycles, working hours, 
                overtime rules, deductions, and employee benefits. This ensures consistent and compliant 
                payroll processing.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Payroll Cycle Configuration */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Payroll Cycle Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Salary Cycle *</label>
                <select
                  name="salaryCycle"
                  value={formData.salaryCycle}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="monthly">Monthly</option>
                  <option value="bi-weekly">Bi-Weekly (Every 2 weeks)</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Payment Date (Day of Month) *</label>
                <input
                  type="number"
                  name="paymentDate"
                  value={formData.paymentDate}
                  onChange={handleChange}
                  required
                  min="1"
                  max="31"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Enter day of month (1-31)</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Working Days Per Month *</label>
                <input
                  type="number"
                  name="workingDaysPerMonth"
                  value={formData.workingDaysPerMonth}
                  onChange={handleChange}
                  required
                  min="20"
                  max="31"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Working Hours Per Day *</label>
                <input
                  type="number"
                  name="workingHoursPerDay"
                  value={formData.workingHoursPerDay}
                  onChange={handleChange}
                  required
                  min="4"
                  max="12"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-2">Weekend Days *</label>
                <div className="flex flex-wrap gap-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                    <label key={day} className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={formData.weekendDays.includes(day)}
                        onChange={() => handleWeekendChange(day)}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{day}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Overtime Policy */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Overtime Policy</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Overtime Policy *</label>
                <select
                  name="overtimePolicy"
                  value={formData.overtimePolicy}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>

              {formData.overtimePolicy === 'enabled' && (
                <div>
                  <label className="block text-sm text-gray-700 mb-2">Default Overtime Rate (Multiplier) *</label>
                  <input
                    type="number"
                    name="defaultOvertimeRate"
                    value={formData.defaultOvertimeRate}
                    onChange={handleChange}
                    required
                    step="0.1"
                    min="1"
                    max="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">e.g., 1.5 = 150% of hourly rate</p>
                </div>
              )}
            </div>
          </div>

          {/* Deduction Policies */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Deduction Policies</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="lateDeductionEnabled"
                    checked={formData.lateDeductionEnabled}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-900">Enable Late Arrival Deduction</span>
                </label>
                
                {formData.lateDeductionEnabled && (
                  <div className="mt-3 ml-7">
                    <label className="block text-sm text-gray-700 mb-2">Deduction Amount Per Day</label>
                    <input
                      type="number"
                      name="lateDeductionRate"
                      value={formData.lateDeductionRate}
                      onChange={handleChange}
                      className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="absentDeductionEnabled"
                    checked={formData.absentDeductionEnabled}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-900">Enable Absence Deduction</span>
                </label>
                
                {formData.absentDeductionEnabled && (
                  <div className="mt-3 ml-7">
                    <label className="block text-sm text-gray-700 mb-2">Deduction Amount Per Day</label>
                    <input
                      type="number"
                      name="absentDeductionRate"
                      value={formData.absentDeductionRate}
                      onChange={handleChange}
                      className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Employment Policies */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Employment Policies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Probation Period (Months) *</label>
                <input
                  type="number"
                  name="probationPeriod"
                  value={formData.probationPeriod}
                  onChange={handleChange}
                  required
                  min="0"
                  max="12"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Notice Period (Days) *</label>
                <input
                  type="number"
                  name="noticePeriod"
                  value={formData.noticePeriod}
                  onChange={handleChange}
                  required
                  min="0"
                  max="90"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Benefits Configuration */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Benefits Configuration</h2>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="gratuityEnabled"
                    checked={formData.gratuityEnabled}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-900">Enable Gratuity/End of Service Benefits</span>
                </label>
                
                {formData.gratuityEnabled && (
                  <div className="mt-3 ml-7">
                    <label className="block text-sm text-gray-700 mb-2">Minimum Years Required</label>
                    <input
                      type="number"
                      name="gratuityYearsRequired"
                      value={formData.gratuityYearsRequired}
                      onChange={handleChange}
                      min="1"
                      max="10"
                      className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="providentFundEnabled"
                    checked={formData.providentFundEnabled}
                    onChange={handleChange}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-900">Enable Provident Fund</span>
                </label>
                
                {formData.providentFundEnabled && (
                  <div className="mt-3 ml-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Employee Contribution %</label>
                      <input
                        type="number"
                        name="providentFundEmployeePercentage"
                        value={formData.providentFundEmployeePercentage}
                        onChange={handleChange}
                        min="0"
                        max="20"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">Employer Contribution %</label>
                      <input
                        type="number"
                        name="providentFundEmployerPercentage"
                        value={formData.providentFundEmployerPercentage}
                        onChange={handleChange}
                        min="0"
                        max="20"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => navigate('/tax/configuration?setup=true')}
            >
              Back to Previous Step
            </Button>
            
            <div className="flex gap-4">
              <Button type="submit" variant="primary" icon={CheckCircle}>
                Complete Setup & Launch System
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}