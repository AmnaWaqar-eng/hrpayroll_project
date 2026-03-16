import { Layout } from '../../components/Layout';
import { Table } from '../../components/Table';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Calendar, Download, Filter } from 'lucide-react';
import { useState } from 'react';
import { Modal } from '../../components/Modal';

export default function AttendanceManagement() {
  const [attendanceData, setAttendanceData] = useState([
    { id: 1, employee: 'John Smith', date: '2025-12-13', clockIn: '09:00 AM', clockOut: '06:00 PM', hours: '9h', status: 'present' },
    { id: 2, employee: 'Sarah Johnson', date: '2025-12-13', clockIn: '08:50 AM', clockOut: '05:55 PM', hours: '9h 5m', status: 'present' },
    { id: 3, employee: 'Mike Wilson', date: '2025-12-13', clockIn: '09:20 AM', clockOut: '06:15 PM', hours: '8h 55m', status: 'late' },
    { id: 4, employee: 'Emily Brown', date: '2025-12-13', clockIn: '-', clockOut: '-', hours: '-', status: 'absent' },
    { id: 5, employee: 'David Lee', date: '2025-12-13', clockIn: '09:05 AM', clockOut: '06:10 PM', hours: '9h 5m', status: 'present' },
    { id: 6, employee: 'Lisa Chen', date: '2025-12-13', clockIn: '-', clockOut: '-', hours: '-', status: 'on-leave' }
  ]);

  const [selectedDate, setSelectedDate] = useState('2025-12-13');
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [correctionData, setCorrectionData] = useState({
    clockIn: '',
    clockOut: '',
    status: 'present'
  });

  const handleExport = () => {
    const csvContent = [
      ['Attendance Report - ' + selectedDate],
      [''],
      ['Employee', 'Date', 'Clock In', 'Clock Out', 'Total Hours', 'Status'],
      ...attendanceData.map(row => [
        row.employee,
        row.date,
        row.clockIn,
        row.clockOut,
        row.hours,
        row.status
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-${selectedDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleEditCorrection = () => {
    setShowCorrectionModal(true);
    setSelectedEmployee(attendanceData[0]);
    setCorrectionData({
      clockIn: '09:00',
      clockOut: '18:00',
      status: 'present'
    });
  };

  const handleSaveCorrection = () => {
    if (selectedEmployee) {
      setAttendanceData(attendanceData.map(emp =>
        emp.id === selectedEmployee.id
          ? {
              ...emp,
              clockIn: correctionData.clockIn,
              clockOut: correctionData.clockOut,
              status: correctionData.status
            }
          : emp
      ));
      setShowCorrectionModal(false);
      alert('Attendance correction saved successfully!');
    }
  };

  const columns = [
    { header: 'Employee', accessor: 'employee' },
    { header: 'Date', accessor: 'date' },
    { header: 'Clock In', accessor: 'clockIn' },
    { header: 'Clock Out', accessor: 'clockOut' },
    { header: 'Total Hours', accessor: 'hours' },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => {
        const variants: any = {
          present: 'success',
          late: 'warning',
          absent: 'danger',
          'on-leave': 'info'
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      }
    }
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Attendance Management</h1>
            <p className="text-gray-600">Track and manage employee attendance</p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={Filter} onClick={() => setShowFilterModal(true)}>Filters</Button>
            <Button variant="secondary" icon={Download} onClick={handleExport}>Export</Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Present Today</p>
            <p className="text-2xl text-green-600">218</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Late</p>
            <p className="text-2xl text-yellow-600">8</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Absent</p>
            <p className="text-2xl text-red-600">3</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">On Leave</p>
            <p className="text-2xl text-blue-600">5</p>
          </div>
        </div>

        {/* Date Filter */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center gap-4">
            <Calendar className="w-5 h-5 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button variant="primary" onClick={() => alert(`Viewing attendance for ${selectedDate}`)}>
              View Attendance
            </Button>
            <Button variant="secondary" onClick={handleEditCorrection}>Edit Correction</Button>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <Table columns={columns} data={attendanceData} />
        </div>

        {/* Correction Modal */}
        <Modal isOpen={showCorrectionModal} onClose={() => setShowCorrectionModal(false)} title="Edit Attendance Correction">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Select Employee</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onChange={(e) => {
                  const emp = attendanceData[parseInt(e.target.value)];
                  setSelectedEmployee(emp);
                }}
              >
                {attendanceData.map((emp, idx) => (
                  <option key={emp.id} value={idx}>{emp.employee}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Clock In Time</label>
              <input
                type="time"
                value={correctionData.clockIn}
                onChange={(e) => setCorrectionData({ ...correctionData, clockIn: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Clock Out Time</label>
              <input
                type="time"
                value={correctionData.clockOut}
                onChange={(e) => setCorrectionData({ ...correctionData, clockOut: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Status</label>
              <select
                value={correctionData.status}
                onChange={(e) => setCorrectionData({ ...correctionData, status: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="present">Present</option>
                <option value="late">Late</option>
                <option value="absent">Absent</option>
                <option value="on-leave">On Leave</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowCorrectionModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={handleSaveCorrection}>Save Correction</Button>
            </div>
          </div>
        </Modal>

        {/* Filter Modal */}
        <Modal isOpen={showFilterModal} onClose={() => setShowFilterModal(false)} title="Filter Attendance">
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Department</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Marketing</option>
                <option>Sales</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Status</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Status</option>
                <option>Present</option>
                <option>Late</option>
                <option>Absent</option>
                <option>On Leave</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowFilterModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => {
                setShowFilterModal(false);
                alert('Filters applied!');
              }}>Apply Filters</Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
}