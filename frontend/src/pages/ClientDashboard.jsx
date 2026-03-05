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
    const statusConfig = {
      completed: {
        bg: "bg-green-100",
        text: "text-green-800",
        dot: "bg-green-500",
      },
      "in progress": {
        bg: "bg-blue-100",
        text: "text-blue-800",
        dot: "bg-blue-500",
      },
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        dot: "bg-yellow-500",
      },
      "on hold": {
        bg: "bg-orange-100",
        text: "text-orange-800",
        dot: "bg-orange-500",
      },
    };

    const config = statusConfig[status?.toLowerCase()] || {
      bg: "bg-gray-100",
      text: "text-gray-800",
      dot: "bg-gray-500",
    };

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}
      >
        <span className={`w-2 h-2 rounded-full ${config.dot} mr-2`}></span>
        {status}
      </span>
    );
  };

  const totalProjects = projects.length;
  const completedProjects = projects.filter(
    (p) => p.status === "completed"
  ).length;
  const inProgressProjects = projects.filter(
    (p) => p.status === "in_progress"
  ).length;

  const stats = [
    {
      label: "Total Projects",
      value: totalProjects,
      icon: FolderIcon,
      bg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      label: "In Progress",
      value: inProgressProjects,
      icon: ClockIcon,
      bg: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
    {
      label: "Completed",
      value: completedProjects,
      icon: CheckCircleIcon,
      bg: "bg-green-100",
      iconColor: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">My Projects</h1>
        <p className="text-gray-600 mt-1">
          Track the progress of your ongoing projects
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <ArrowPathIcon className="w-8 h-8 text-gray-400 animate-spin" />
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center border border-gray-100">
          <FolderIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No Projects Yet
          </h3>
          <p className="text-gray-500">
            Your projects will appear here once assigned
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                    {project.title}
                  </h3>
                  {getStatusBadge(project.status)}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm">
                    <UserIcon className="w-4 h-4 text-gray-400 mr-2" />
                    <span className="text-gray-600">Developer:</span>
                    <span className="ml-2 font-medium text-gray-900">
                      {project.developer_name || "Not assigned"}
                    </span>
                  </div>

                  {project.status !== "completed" && (
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>
                          {project.status === "in_progress" ? "60%" : "20%"}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            project.status === "in_progress"
                              ? "bg-blue-600 w-3/5"
                              : "bg-yellow-600 w-1/5"
                          }`}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    Last updated: 2 days ago
                  </span>
                  <button
                    className="text-blue-600 hover:text-blue-800 font-medium"
                    onClick={() => navigate(`/project/${project.id}`)}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}