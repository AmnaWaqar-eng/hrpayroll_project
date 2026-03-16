import { Layout } from "../../components/Layout";
import { Table } from "../../components/Table";
import { Badge } from "../../components/Badge";
import { Search, Filter, Download } from "lucide-react";
import { Button } from "../../components/Button";
import { useState } from "react";

const initialAuditLogs = [
  {
    id: 1,
    user: "Admin User",
    action: "Approved Payroll",
    module: "Payroll",
    timestamp: "2025-12-13 10:30:25",
    ip: "192.168.1.1",
    status: "success",
  },
  {
    id: 2,
    user: "HR Manager",
    action: "Added Employee",
    module: "Employees",
    timestamp: "2025-12-13 09:15:10",
    ip: "192.168.1.2",
    status: "success",
  },
  {
    id: 3,
    user: "HR Manager",
    action: "Updated Employee Profile",
    module: "Employees",
    timestamp: "2025-12-13 08:45:32",
    ip: "192.168.1.2",
    status: "success",
  },
  {
    id: 4,
    user: "Admin User",
    action: "Changed Tax Configuration",
    module: "Settings",
    timestamp: "2025-12-12 16:20:15",
    ip: "192.168.1.1",
    status: "success",
  },
  {
    id: 5,
    user: "HR Manager",
    action: "Failed Login Attempt",
    module: "Authentication",
    timestamp: "2025-12-12 14:10:05",
    ip: "192.168.1.5",
    status: "failed",
  },
  {
    id: 6,
    user: "Accountant",
    action: "Generated Tax Report",
    module: "Reports",
    timestamp: "2025-12-12 11:30:42",
    ip: "192.168.1.3",
    status: "success",
  },
  {
    id: 7,
    user: "HR Manager",
    action: "Approved Leave Request",
    module: "Leaves",
    timestamp: "2025-12-12 10:15:20",
    ip: "192.168.1.2",
    status: "success",
  },
  {
    id: 8,
    user: "Admin User",
    action: "Deleted Employee Record",
    module: "Employees",
    timestamp: "2025-12-11 15:45:30",
    ip: "192.168.1.1",
    status: "success",
  },
];

export default function HRAuditLogs() {
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedModule, setSelectedModule] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedDate, setSelectedDate] =
    useState("2025-12-13");

  const handleExport = () => {
    const csvContent = [
      [
        "User",
        "Action",
        "Module",
        "Timestamp",
        "IP Address",
        "Status",
      ],
      ...auditLogs.map((log) => [
        log.user,
        log.action,
        log.module,
        log.timestamp,
        log.ip,
        log.status,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hr-audit-logs-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    alert("Audit logs exported successfully!");
  };

  const columns = [
    { header: "User", accessor: "user" },
    { header: "Action", accessor: "action" },
    { header: "Module", accessor: "module" },
    { header: "Timestamp", accessor: "timestamp" },
    { header: "IP Address", accessor: "ip" },
    {
      header: "Status",
      accessor: "status",
      cell: (value: string) => (
        <Badge
          variant={value === "success" ? "success" : "danger"}
        >
          {value}
        </Badge>
      ),
    },
  ];

  return (
    <Layout userRole="hr">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-1">
              HR Audit Logs
            </h1>
            <p className="text-gray-600">
              Track all HR system activities
            </p>
          </div>
          <Button
            variant="secondary"
            icon={Download}
            onClick={handleExport}
          >
            Export Logs
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedModule}
              onChange={(e) =>
                setSelectedModule(e.target.value)
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Modules</option>
              <option value="payroll">Payroll</option>
              <option value="employees">Employees</option>
              <option value="leaves">Leaves</option>
              <option value="reports">Reports</option>
            </select>
            <select
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value)
              }
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
            </select>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Audit Table */}
        <div className="bg-white rounded-lg border border-gray-200">
          <Table columns={columns} data={auditLogs} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">
              Total Actions Today
            </p>
            <p className="text-2xl text-blue-600">127</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">
              Successful
            </p>
            <p className="text-2xl text-green-600">122</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">Failed</p>
            <p className="text-2xl text-red-600">5</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <p className="text-sm text-gray-600 mb-1">
              Active Users
            </p>
            <p className="text-2xl text-purple-600">8</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}