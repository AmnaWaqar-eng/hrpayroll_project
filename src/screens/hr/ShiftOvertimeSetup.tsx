import { Layout } from '../../components/Layout';
import { Button } from '../../components/Button';
import { Plus, Edit, Trash2, Save } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';

export default function ShiftOvertimeSetup() {
  const [shifts, setShifts] = useState([
    { id: 1, name: 'Morning Shift', startTime: '09:00 AM', endTime: '06:00 PM', days: 'Mon-Fri' },
    { id: 2, name: 'Evening Shift', startTime: '02:00 PM', endTime: '11:00 PM', days: 'Mon-Fri' },
    { id: 3, name: 'Night Shift', startTime: '11:00 PM', endTime: '08:00 AM', days: 'Mon-Fri' }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedShift, setSelectedShift] = useState<any>(null);
  const [newShift, setNewShift] = useState({
    name: '',
    startTime: '',
    endTime: '',
    days: 'Mon-Fri'
  });

  const [overtimeSettings, setOvertimeSettings] = useState({
    overtimeRate: 1.5,
    minHours: 1,
    weekendRate: 2,
    autoApprove: false
  });

  const handleAddShift = () => {
    const shift = {
      id: shifts.length + 1,
      ...newShift
    };
    setShifts([...shifts, shift]);
    setShowAddModal(false);
    setNewShift({ name: '', startTime: '', endTime: '', days: 'Mon-Fri' });
    alert('Shift added successfully!');
  };

  const handleEditShift = (shift: any) => {
    setSelectedShift(shift);
    setNewShift({
      name: shift.name,
      startTime: shift.startTime,
      endTime: shift.endTime,
      days: shift.days
    });
    setShowEditModal(true);
  };

  const handleUpdateShift = () => {
    setShifts(shifts.map(s => 
      s.id === selectedShift.id ? { ...s, ...newShift } : s
    ));
    setShowEditModal(false);
    setNewShift({ name: '', startTime: '', endTime: '', days: 'Mon-Fri' });
    alert('Shift updated successfully!');
  };

  const handleDeleteShift = (id: number) => {
    if (confirm('Are you sure you want to delete this shift?')) {
      setShifts(shifts.filter(s => s.id !== id));
      alert('Shift deleted successfully!');
    }
  };

  const handleSaveOvertimeSettings = () => {
    alert('Overtime settings saved successfully!');
  };

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Shift & Overtime Setup</h1>
            <p className="text-gray-600">Configure shift timings and overtime rules</p>
          </div>
          <Button variant="primary" icon={Plus} onClick={() => setShowAddModal(true)}>Add Shift</Button>
        </div>

        {/* Shifts */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Shifts</h2>
          <div className="space-y-3">
            {shifts.map((shift) => (
              <div key={shift.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="text-gray-900">{shift.name}</p>
                  <p className="text-sm text-gray-600">{shift.startTime} - {shift.endTime} • {shift.days}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    onClick={() => handleEditShift(shift)}
                    title="Edit Shift"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    onClick={() => handleDeleteShift(shift.id)}
                    title="Delete Shift"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overtime Rules */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-gray-900 mb-4">Overtime Rules</h2>
          <div className="space-y-4 max-w-2xl">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Overtime Rate Multiplier</label>
              <input
                type="number"
                value={overtimeSettings.overtimeRate}
                onChange={(e) => setOvertimeSettings({ ...overtimeSettings, overtimeRate: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">e.g., 1.5 means 150% of hourly rate</p>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Minimum Overtime Hours</label>
              <input
                type="number"
                value={overtimeSettings.minHours}
                onChange={(e) => setOvertimeSettings({ ...overtimeSettings, minHours: parseInt(e.target.value) || 0 })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Weekend Overtime Rate</label>
              <input
                type="number"
                value={overtimeSettings.weekendRate}
                onChange={(e) => setOvertimeSettings({ ...overtimeSettings, weekendRate: parseFloat(e.target.value) || 0 })}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="auto-approve" 
                checked={overtimeSettings.autoApprove}
                onChange={(e) => setOvertimeSettings({ ...overtimeSettings, autoApprove: e.target.checked })}
                className="w-4 h-4 text-blue-600" 
              />
              <label htmlFor="auto-approve" className="text-sm text-gray-700">Auto-approve overtime under 2 hours</label>
            </div>
          </div>
        </div>

        <Button variant="primary" icon={Save} onClick={handleSaveOvertimeSettings}>Save Changes</Button>

        {/* Add Shift Modal */}
        <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Shift">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Shift Name *</label>
              <input
                type="text"
                value={newShift.name}
                onChange={(e) => setNewShift({ ...newShift, name: e.target.value })}
                placeholder="e.g., Morning Shift"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Start Time *</label>
              <input
                type="time"
                value={newShift.startTime}
                onChange={(e) => setNewShift({ ...newShift, startTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">End Time *</label>
              <input
                type="time"
                value={newShift.endTime}
                onChange={(e) => setNewShift({ ...newShift, endTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Working Days</label>
              <input
                type="text"
                value={newShift.days}
                onChange={(e) => setNewShift({ ...newShift, days: e.target.value })}
                placeholder="e.g., Mon-Fri"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleAddShift}>Add Shift</Button>
            </div>
          </div>
        </Modal>

        {/* Edit Shift Modal */}
        <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Shift">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Shift Name *</label>
              <input
                type="text"
                value={newShift.name}
                onChange={(e) => setNewShift({ ...newShift, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Start Time *</label>
              <input
                type="time"
                value={newShift.startTime}
                onChange={(e) => setNewShift({ ...newShift, startTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">End Time *</label>
              <input
                type="time"
                value={newShift.endTime}
                onChange={(e) => setNewShift({ ...newShift, endTime: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Working Days</label>
              <input
                type="text"
                value={newShift.days}
                onChange={(e) => setNewShift({ ...newShift, days: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleUpdateShift}>Update Shift</Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}