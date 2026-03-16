import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Save, Plus, Edit, Trash2, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { Modal } from '../../components/Modal';
import { getTaxTemplateById } from '../../data/taxTemplates';

export default function TaxConfiguration() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isSetupMode = searchParams.get('setup') === 'true';
  const templateId = searchParams.get('template');
  const isScratchMode = searchParams.get('mode') === 'scratch';

  const [taxSlabs, setTaxSlabs] = useState(
    isScratchMode ? [] : [
      { id: 1, from: 0, to: 600000, rate: 0 },
      { id: 2, from: 600001, to: 1200000, rate: 5 },
      { id: 3, from: 1200001, to: 2400000, rate: 10 },
      { id: 4, from: 2400001, to: 3600000, rate: 15 },
      { id: 5, from: 3600001, to: 6000000, rate: 20 },
      { id: 6, from: 6000001, to: null, rate: 25 }
    ]
  );

  const [gstRates, setGstRates] = useState({
    standard: 18,
    reduced: 12,
    zero: 0
  });

  const [otherSettings, setOtherSettings] = useState({
    providentFund: 10,
    eobi: 1500,
    professionalTax: 200,
    autoCalculate: true,
    applyAnnual: false
  });

  // Load template data if template ID is provided
  useEffect(() => {
    if (templateId) {
      const template = getTaxTemplateById(templateId);
      if (template) {
        // Load tax slabs from template
        const slabsWithIds = template.slabs.map((slab, index) => ({
          id: index + 1,
          from: slab.from,
          to: slab.to,
          rate: slab.rate
        }));
        setTaxSlabs(slabsWithIds);

        // Load GST rates
        setGstRates({
          standard: template.settings.gstStandard,
          reduced: template.settings.gstReduced || 12,
          zero: template.settings.gstZero || 0
        });

        // Load other settings
        setOtherSettings({
          providentFund: template.settings.providentFund,
          eobi: template.settings.eobi,
          professionalTax: template.settings.professionalTax,
          autoCalculate: template.settings.autoCalculate,
          applyAnnual: template.settings.applyAnnualRebate
        });
      }
    }
  }, [templateId]);

  const [showAddRateModal, setShowAddRateModal] = useState(false);
  const [showAddSlabModal, setShowAddSlabModal] = useState(false);
  const [showEditSlabModal, setShowEditSlabModal] = useState(false);
  const [selectedSlab, setSelectedSlab] = useState<any>(null);
  const [newSlab, setNewSlab] = useState({ from: 0, to: 0, rate: 0 });

  const handleSaveChanges = () => {
    alert('Tax configuration saved successfully!\nAll settings have been updated.');
  };

  const handleAddRate = () => {
    setShowAddRateModal(true);
  };

  const handleAddSlab = () => {
    const slab = {
      id: taxSlabs.length + 1,
      from: newSlab.from,
      to: newSlab.to || null,
      rate: newSlab.rate
    };
    setTaxSlabs([...taxSlabs, slab]);
    setShowAddSlabModal(false);
    setNewSlab({ from: 0, to: 0, rate: 0 });
    alert('Tax slab added successfully!');
  };

  const handleEditSlab = (slab: any) => {
    setSelectedSlab(slab);
    setNewSlab({
      from: slab.from,
      to: slab.to || 0,
      rate: slab.rate
    });
    setShowEditSlabModal(true);
  };

  const handleUpdateSlab = () => {
    setTaxSlabs(taxSlabs.map(s =>
      s.id === selectedSlab.id
        ? { ...s, from: newSlab.from, to: newSlab.to || null, rate: newSlab.rate }
        : s
    ));
    setShowEditSlabModal(false);
    setNewSlab({ from: 0, to: 0, rate: 0 });
    alert('Tax slab updated successfully!');
  };

  const handleDeleteSlab = (id: number) => {
    if (confirm('Are you sure you want to delete this tax slab?')) {
      setTaxSlabs(taxSlabs.filter(s => s.id !== id));
      alert('Tax slab deleted successfully!');
    }
  };

  const handleContinueSetup = () => {
    if (taxSlabs.length === 0) {
      alert('Please add at least one tax slab before continuing.');
      return;
    }
    alert('Tax configuration saved successfully!');
    navigate('/setup?step=5');
  };

  const handleBackToWelcome = () => {
    navigate('/setup/tax-welcome');
  };

  return (
    <Layout userRole="accountant">
      <div className="space-y-6">
        {/* Setup Mode Banner */}
        {isSetupMode && (
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl">Setup Mode: Tax Configuration</h3>
                </div>
                <p className="text-blue-100 mb-4">
                  {templateId 
                    ? `Configuring tax settings using "${getTaxTemplateById(templateId)?.name}" template. You can customize any values below.`
                    : isScratchMode
                    ? 'Starting from scratch. Add your custom tax slabs and settings below.'
                    : 'Configure your tax rules, slabs, and compliance settings for payroll processing.'}
                </p>
                <div className="flex items-center gap-3">
                  <Button 
                    variant="secondary" 
                    onClick={handleBackToWelcome}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/40"
                  >
                    ← Back to Template Selection
                  </Button>
                  <Button 
                    variant="primary" 
                    onClick={handleContinueSetup}
                    className="bg-white text-blue-600 hover:bg-blue-50"
                  >
                    Save & Continue to Payroll Policies
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State for Scratch Mode */}
        {isScratchMode && taxSlabs.length === 0 && (
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-medium text-amber-900 mb-1">
                  No Tax Slabs Configured
                </h4>
                <p className="text-sm text-amber-800 mb-3">
                  You're starting from scratch. Add your first tax slab to begin configuring your tax structure.
                </p>
                <Button 
                  variant="primary" 
                  size="sm" 
                  icon={Plus}
                  onClick={() => setShowAddSlabModal(true)}
                >
                  Add Your First Tax Slab
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Tax Configuration</h1>
            <p className="text-gray-600">Configure tax rates and slabs</p>
          </div>
          <Button variant="primary" icon={Save} onClick={handleSaveChanges}>Save Changes</Button>
        </div>

        {/* GST/VAT Configuration */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">GST/VAT Rates</h2>
            <Button variant="secondary" size="sm" icon={Plus} onClick={handleAddRate}>Add Rate</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Standard Rate (%)</label>
              <input
                type="number"
                value={gstRates.standard}
                onChange={(e) => setGstRates({ ...gstRates, standard: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Reduced Rate (%)</label>
              <input
                type="number"
                value={gstRates.reduced}
                onChange={(e) => setGstRates({ ...gstRates, reduced: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Zero Rate (%)</label>
              <input
                type="number"
                value={gstRates.zero}
                onChange={(e) => setGstRates({ ...gstRates, zero: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Income Tax Slabs */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900">Income Tax Slabs</h2>
            <Button variant="secondary" size="sm" icon={Plus} onClick={() => setShowAddSlabModal(true)}>Add Slab</Button>
          </div>
          {taxSlabs.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                <AlertCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-gray-900 mb-2">No Tax Slabs Configured</h3>
              <p className="text-gray-600 mb-4">
                Add tax slabs to define income tax rates for different income brackets.
              </p>
              <Button 
                variant="primary" 
                icon={Plus}
                onClick={() => setShowAddSlabModal(true)}
              >
                Add Your First Tax Slab
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left px-4 py-3 text-sm text-gray-600">From (PKR)</th>
                    <th className="text-left px-4 py-3 text-sm text-gray-600">To (PKR)</th>
                    <th className="text-left px-4 py-3 text-sm text-gray-600">Tax Rate (%)</th>
                    <th className="text-left px-4 py-3 text-sm text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {taxSlabs.map((slab) => (
                    <tr key={slab.id} className="border-b border-gray-100">
                      <td className="px-4 py-3 text-sm text-gray-900">{slab.from.toLocaleString()}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{slab.to ? slab.to.toLocaleString() : 'Above'}</td>
                      <td className="px-4 py-3 text-sm text-gray-900">{slab.rate}%</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button 
                            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            onClick={() => handleEditSlab(slab)}
                            title="Edit Slab"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            onClick={() => handleDeleteSlab(slab.id)}
                            title="Delete Slab"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Other Tax Settings */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Other Tax Settings</h2>
          <div className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Provident Fund Rate (%)</label>
              <input
                type="number"
                value={otherSettings.providentFund}
                onChange={(e) => setOtherSettings({ ...otherSettings, providentFund: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">EOBI Contribution (PKR)</label>
              <input
                type="number"
                value={otherSettings.eobi}
                onChange={(e) => setOtherSettings({ ...otherSettings, eobi: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Professional Tax (PKR/Month)</label>
              <input
                type="number"
                value={otherSettings.professionalTax}
                onChange={(e) => setOtherSettings({ ...otherSettings, professionalTax: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="auto-calculate" 
                checked={otherSettings.autoCalculate}
                onChange={(e) => setOtherSettings({ ...otherSettings, autoCalculate: e.target.checked })}
                className="w-4 h-4 text-blue-600" 
              />
              <label htmlFor="auto-calculate" className="text-sm text-gray-700">Auto-calculate tax on salary changes</label>
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="apply-annual" 
                checked={otherSettings.applyAnnual}
                onChange={(e) => setOtherSettings({ ...otherSettings, applyAnnual: e.target.checked })}
                className="w-4 h-4 text-blue-600" 
              />
              <label htmlFor="apply-annual" className="text-sm text-gray-700">Apply annual tax rebate automatically</label>
            </div>
          </div>
        </div>

        <Button variant="primary" icon={Save} onClick={handleSaveChanges}>Save All Changes</Button>

        {/* Add Rate Modal */}
        <Modal isOpen={showAddRateModal} onClose={() => setShowAddRateModal(false)} title="Add GST/VAT Rate">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Rate Name</label>
              <input
                type="text"
                placeholder="e.g., Luxury Tax"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Rate Percentage (%)</label>
              <input
                type="number"
                placeholder="e.g., 25"
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowAddRateModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => {
                setShowAddRateModal(false);
                alert('New GST/VAT rate added successfully!');
              }}>Add Rate</Button>
            </div>
          </div>
        </Modal>

        {/* Add Slab Modal */}
        <Modal isOpen={showAddSlabModal} onClose={() => setShowAddSlabModal(false)} title="Add Tax Slab">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">From Amount (PKR)</label>
              <input
                type="number"
                value={newSlab.from}
                onChange={(e) => setNewSlab({ ...newSlab, from: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">To Amount (PKR) - Leave 0 for "Above"</label>
              <input
                type="number"
                value={newSlab.to}
                onChange={(e) => setNewSlab({ ...newSlab, to: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Tax Rate (%)</label>
              <input
                type="number"
                value={newSlab.rate}
                onChange={(e) => setNewSlab({ ...newSlab, rate: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowAddSlabModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleAddSlab}>Add Slab</Button>
            </div>
          </div>
        </Modal>

        {/* Edit Slab Modal */}
        <Modal isOpen={showEditSlabModal} onClose={() => setShowEditSlabModal(false)} title="Edit Tax Slab">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">From Amount (PKR)</label>
              <input
                type="number"
                value={newSlab.from}
                onChange={(e) => setNewSlab({ ...newSlab, from: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">To Amount (PKR) - Leave 0 for "Above"</label>
              <input
                type="number"
                value={newSlab.to}
                onChange={(e) => setNewSlab({ ...newSlab, to: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Tax Rate (%)</label>
              <input
                type="number"
                value={newSlab.rate}
                onChange={(e) => setNewSlab({ ...newSlab, rate: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowEditSlabModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleUpdateSlab}>Update Slab</Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}