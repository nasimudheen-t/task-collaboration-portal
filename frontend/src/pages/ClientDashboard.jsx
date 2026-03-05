import { useEffect, useState } from "react";
import API from "../services/api";
import {
  FolderIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import StatCard from "../ui/StatCard";
import "../styles/ClientDashboard.css";
import Logout from "../components/Logout";

export default function ClientDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await API.get("/client/projects");
        setProjects(res.data);
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const getStatusBadge = (status) => {
    const statusClasses = {
      completed: "badge-green",
      "in progress": "badge-blue",
      pending: "badge-yellow",
      "on hold": "badge-orange",
    };

    const className = statusClasses[status?.toLowerCase()] || "badge-gray";

    return (
      <span className={`status-badge ${className}`}>
        <span className="status-dot"></span>
        {status}
      </span>
    );
  };

  const totalProjects = projects.length;

  const completedProjects = projects.filter(
    (p) => p.status === "completed",
  ).length;

  const inProgressProjects = projects.filter(
    (p) => p.status === "in_progress",
  ).length;

  const stats = [
    {
      label: "Total Projects",
      value: totalProjects,
      icon: FolderIcon,
      color: "blue",
    },
    {
      label: "In Progress",
      value: inProgressProjects,
      icon: ClockIcon,
      color: "yellow",
    },
    {
      label: "Completed",
      value: completedProjects,
      icon: CheckCircleIcon,
      color: "green",
    },
  ];

  return (
    <div className="client-dashboard">
      <div className="dashboard-header">
        <h1>My Projects</h1>
        <p>Track the progress of your ongoing projects</p>
        <Logout/>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {loading ? (
        <div className="loading-container">
          <ArrowPathIcon className="loading-icon" />
        </div>
      ) : projects.length === 0 ? (
        <div className="empty-card">
          <FolderIcon className="empty-icon" />

          <h3>No Projects Yet</h3>

          <p>Your projects will appear here once assigned</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-body">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>

                  {getStatusBadge(project.status)}
                </div>

                <div className="project-details">
                  <div className="developer-row">
                    <UserIcon className="developer-icon" />

                    <span className="developer-label">Developer:</span>

                    <span className="developer-name">
                      {project.developer_name || "Not assigned"}
                    </span>
                  </div>

                  {project.status !== "completed" && (
                    <div className="progress-section">
                      <div className="progress-header">
                        <span>Progress</span>

                        <span>
                          {project.status === "in_progress" ? "60%" : "20%"}
                        </span>
                      </div>

                      <div className="progress-bar">
                        <div
                          className={
                            project.status === "in_progress"
                              ? "progress-blue"
                              : "progress-yellow"
                          }
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="project-footer">
                <span className="updated-text">Last updated: 2 days ago</span>

                <button
                  className="details-btn"
                  onClick={() => navigate(`/project/${project.id}`)}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
