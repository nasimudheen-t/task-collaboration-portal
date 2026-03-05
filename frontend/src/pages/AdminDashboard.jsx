import { useEffect, useState } from "react";
import API from "../services/api";
import {
  FolderIcon,
  CheckCircleIcon,
  ClockIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import "../styles/AdminDashboard.css";
import CreateUserForm from "../components/CreateUserForm";
import CreateProjectModal from "../components/CreateProjectModal";
import StatCard from "../ui/StatCard";
import Logout from "../components/Logout";
export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("");

  const fetchProjects = async (status = "") => {
    try {
      const url = status
        ? `/admin/projects?status=${status}`
        : "/admin/projects";

      const res = await API.get(url);

      setProjects(res.data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects(statusFilter);
  }, [statusFilter]);

  // Status badge color mapping
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "in_progress":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Stats data
  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderIcon,
      color: "bg-blue-500",
    },
    {
      label: "Active Projects",
      value: projects.filter((p) => p.status === "in progress").length,
      icon: ClockIcon,
      color: "bg-green-500",
    },
    {
      label: "Completed",
      value: projects.filter((p) => p.status === "completed").length,
      icon: CheckCircleIcon,
      color: "bg-purple-500",
    },
    {
      label: "Team Members",
      value: "12",
      icon: UserGroupIcon,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="admin-page">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
       
        <p>Manage and monitor all projects</p>
             <Logout/>
        <div className="filter-bar">
          <h2>All Projects</h2>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-select"
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="action-buttons">
        <CreateUserForm
          title="Create Developer"
          endpoint="/admin/create-developer"
        />

        <CreateUserForm title="Create Client" endpoint="/admin/create-client" />

        <CreateProjectModal refreshProjects={fetchProjects} />
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      <div className="table-card">
        <div className="table-header">
          <h2>All Projects</h2>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Project Title</th>
                <th>Status</th>
                <th>Developer</th>
                <th>Client</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    Loading projects...
                  </td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    No projects found
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="project-title">{project.title}</div>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusColor(
                          project.status,
                        )}`}
                      >
                        {project.status}
                      </span>
                    </td>

                    <td className="table-text">
                      {project.developer_name || "Not assigned"}
                    </td>

                    <td className="table-text">
                      {project.client_name || "Not assigned"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
