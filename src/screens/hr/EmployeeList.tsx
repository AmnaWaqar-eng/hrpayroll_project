import { Layout } from '../../components/Layout';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Table } from '../../components/Table';
import { Plus, Search, Filter, Eye, Edit, UserX } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

const employees = [
  { id: 1, name: 'John Smith', role: 'Software Engineer', department: 'Engineering', status: 'active', salary: 85000 },
  { id: 2, name: 'Sarah Johnson', role: 'Marketing Manager', department: 'Marketing', status: 'active', salary: 75000 },
  { id: 3, name: 'Mike Wilson', role: 'Sales Executive', department: 'Sales', status: 'active', salary: 65000 },
  { id: 4, name: 'Emily Brown', role: 'HR Specialist', department: 'HR', status: 'active', salary: 55000 },
  { id: 5, name: 'David Lee', role: 'Accountant', department: 'Finance', status: 'active', salary: 60000 },
  { id: 6, name: 'Lisa Chen', role: 'Product Designer', department: 'Engineering', status: 'active', salary: 70000 },
  { id: 7, name: 'Tom Anderson', role: 'Data Analyst', department: 'Engineering', status: 'on-leave', salary: 68000 },
  { id: 8, name: 'Jessica White', role: 'Content Writer', department: 'Marketing', status: 'active', salary: 50000 },
  { id: 9, name: 'Robert Taylor', role: 'DevOps Engineer', department: 'Engineering', status: 'active', salary: 80000 },
  { id: 10, name: 'Amanda Green', role: 'Recruiter', department: 'HR', status: 'active', salary: 52000 }
];

export default function EmployeeList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');

  const filteredEmployees = employees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         emp.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = filterDepartment === 'all' || emp.department === filterDepartment;
    return matchesSearch && matchesDepartment;
  });

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Role', accessor: 'role' },
    { header: 'Department', accessor: 'department' },
    {
      header: 'Status',
      accessor: 'status',
      cell: (value: string) => (
        <Badge variant={value === 'active' ? 'success' : 'warning'}>
          {value}
        </Badge>
      )
    },
    {
      header: 'Salary',
      accessor: 'salary',
      cell: (value: number) => `PKR ${value.toLocaleString()}`
    },
    {
      header: 'Actions',
      accessor: 'actions',
      cell: (_: any, row: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => navigate(`/hr/employees/${row.id}`)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(`/hr/employees/edit/${row.id}`)}
            className="p-1 text-gray-600 hover:bg-gray-50 rounded"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button className="p-1 text-red-600 hover:bg-red-50 rounded">
            <UserX className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">Employee List</h1>
            <p className="text-gray-600">{filteredEmployees.length} employees found</p>
          </div>
          <Button
            variant="primary"
            icon={Plus}
            onClick={() => navigate('/hr/employees/add')}
          >
            Add Employee
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>
            <Button variant="secondary" icon={Filter}>
              More Filters
            </Button>
          </div>
        </div>

        {/* Employee Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <Table
            columns={columns}
            data={filteredEmployees}
            onRowClick={(row) => navigate(`/hr/employees/${row.id}`)}
          />
        </div>
      </div>
    </Layout>
  );
}