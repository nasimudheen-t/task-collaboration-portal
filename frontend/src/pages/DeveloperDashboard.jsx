import { useEffect, useState } from "react";
import API from "../services/api";
import {
  FolderIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowPathIcon,
  EyeIcon,
  EllipsisHorizontalIcon,
} from "@heroicons/react/24/outline";
import UpdateProjectStatus from "../components/UpdateProjectStatus";
import AddProjectNote from "../components/AddProjectNote";
import { useNavigate } from "react-router-dom";
import StatCard from "../ui/StatCard";
import "../styles/DeveloperDashboard.css";
import Logout from "../components/Logout";

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/developer/projects");
        setProjects(res.data);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      completed: "bg-green-100 text-green-800 border-green-200",
      "in progress": "bg-blue-100 text-blue-800 border-blue-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      "on hold": "bg-orange-100 text-orange-800 border-orange-200",
    };
    return (
      styles[status?.toLowerCase()] ||
      "bg-gray-100 text-gray-800 border-gray-200"
    );
  };

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || project.status?.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalProjects = projects.length;
  const completedProjects = projects.filter(
    (p) => p.status === "completed",
  ).length;
  const inProgressProjects = projects.filter(
    (p) => p.status === "in progress",
  ).length;
  const pendingProjects = projects.filter((p) => p.status === "pending").length;

  const stats = [
    {
      label: "Total Projects",
      value: totalProjects,
      icon: FolderIcon,
      bg: "bg-indigo-100",
      iconColor: "text-indigo-600",
    },
    {
      label: "In Progress",
      value: inProgressProjects,
      icon: ClockIcon,
      bg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      label: "Completed",
      value: completedProjects,
      icon: CheckCircleIcon,
      bg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      label: "Pending",
      value: pendingProjects,
      icon: UserGroupIcon,
      bg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Manage and monitor all projects</p>
        <Logout />
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="filter-card">
        <div className="filter-card-inner">
          <div className="search-box">
            <MagnifyingGlassIcon className="search-icon" />

            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="status-filter">
            <FunnelIcon className="search-icon" />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="on hold">On Hold</option>
            </select>
          </div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <h2>All Projects</h2>

          <span>
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Project Details</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="3" className="loading-row">
                    <ArrowPathIcon className="loading-icon" />
                    Loading projects...
                  </td>
                </tr>
              ) : filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan="3" className="loading-row">
                    <FolderIcon className="empty-icon" />
                    No projects found
                  </td>
                </tr>
              ) : (
                filteredProjects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      <div className="project-title">{project.title}</div>

                      <div className="project-meta">ID: {project.id}</div>

                      {project.client_name && (
                        <div className="project-meta">
                          Client: {project.client_name}
                        </div>
                      )}
                    </td>

                    <td>
                      <div className="status-container">
                        <span
                          className={`status-badge ${getStatusBadge(
                            project.status,
                          )}`}
                        >
                          {project.status}
                        </span>

                        <UpdateProjectStatus
                          projectId={project.id}
                          currentStatus={project.status}
                          refresh={() => window.location.reload()}
                        />
                      </div>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => navigate(`/project/${project.id}`)}
                          className="icon-btn"
                        >
                          <EyeIcon className="action-icon" />
                        </button>

                        <AddProjectNote
                          projectId={project.id}
                          refresh={() => window.location.reload()}
                        />

                        <button className="icon-btn">
                          <EllipsisHorizontalIcon className="action-icon" />
                        </button>
                      </div>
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
