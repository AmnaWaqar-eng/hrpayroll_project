import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Save, ArrowRight, Building2, Info } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { organizationProfile } from '../../data/mockData';

export default function OrganizationSetup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: organizationProfile.companyName,
    industryType: organizationProfile.industryType,
    businessCategory: organizationProfile.businessCategory,
    country: organizationProfile.country,
    region: organizationProfile.region,
    fiscalYearStart: organizationProfile.fiscalYearStart,
    taxAuthority: organizationProfile.taxAuthority,
    currency: organizationProfile.currency,
    registrationNumber: organizationProfile.registrationNumber || '',
    taxIdentificationNumber: organizationProfile.taxIdentificationNumber || '',
    address: organizationProfile.address || '',
    contactEmail: organizationProfile.contactEmail || '',
    contactPhone: organizationProfile.contactPhone || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Organization setup data:', formData);
    alert('Organization setup saved successfully!');
    navigate('/setup/job-roles');
  };

  return (
    <Layout userRole="admin">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-1">Organization Setup</h1>
          <p className="text-gray-600">Configure your company profile and business information</p>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-blue-900 mb-1">
                Step 1 of 4 - Why This Matters
              </h3>
              <p className="text-sm text-blue-700">
                Your business category and country settings determine tax rules, payroll structures, 
                and compliance requirements. This ensures the system adapts to your specific needs.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-2">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Industry Type *</label>
                <select
                  name="industryType"
                  value={formData.industryType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Industry</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Retail">Retail</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Finance">Finance & Banking</option>
                  <option value="Construction">Construction</option>
                  <option value="Services">Professional Services</option>
                  <option value="Government">Government</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Business Category *</label>
                <select
                  name="businessCategory"
                  value={formData.businessCategory}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Category</option>
                  <option value="government">Government / Public Sector</option>
                  <option value="private">Private Company / Corporate</option>
                  <option value="retail">Retail Business</option>
                  <option value="manufacturing">Manufacturing / Factory</option>
                  <option value="services">Services / Consulting</option>
                  <option value="sme">SME / Small Business</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  This affects payroll structures (e.g., BPS scales for government)
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Country *</label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Country</option>
                  <option value="Pakistan">Pakistan</option>
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="UAE">UAE</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="Other">Other</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Determines tax authority and regulations
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Region / City</label>
                <input
                  type="text"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  placeholder="e.g., Islamabad, Karachi"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Financial Configuration */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Financial Configuration</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Fiscal Year Start *</label>
                <select
                  name="fiscalYearStart"
                  value={formData.fiscalYearStart}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Pakistan: July, India: April, US: January
                </p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Tax Authority *</label>
                <select
                  name="taxAuthority"
                  value={formData.taxAuthority}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Authority</option>
                  <option value="FBR">FBR (Pakistan)</option>
                  <option value="IRS">IRS (USA)</option>
                  <option value="HMRC">HMRC (UK)</option>
                  <option value="Income Tax India">Income Tax Department (India)</option>
                  <option value="FTA">FTA (UAE)</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Currency *</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Currency</option>
                  <option value="PKR">PKR - Pakistani Rupee</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="AED">AED - UAE Dirham</option>
                  <option value="SAR">SAR - Saudi Riyal</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Tax Identification Number (TIN/NTN)</label>
                <input
                  type="text"
                  name="taxIdentificationNumber"
                  value={formData.taxIdentificationNumber}
                  onChange={handleChange}
                  placeholder="e.g., 1234567-8"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Registration Details */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-gray-900 mb-4">Registration Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Company Registration Number</label>
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="e.g., PVT-2020-123456"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Contact Email</label>
                <input
                  type="email"
                  name="contactEmail"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  placeholder="info@company.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-2">Contact Phone</label>
                <input
                  type="tel"
                  name="contactPhone"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  placeholder="+92-51-1234567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 mb-2">Company Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Enter full address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => navigate('/setup')}
            >
              Back to Setup Wizard
            </Button>
            
            <div className="flex gap-4">
              <Button type="submit" variant="secondary" icon={Save}>
                Save & Continue Later
              </Button>
              <Button type="submit" variant="primary" icon={ArrowRight}>
                Save & Continue to Next Step
              </Button>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  );
}