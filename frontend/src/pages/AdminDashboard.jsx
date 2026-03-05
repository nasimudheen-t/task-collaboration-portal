    import { useEffect, useState } from "react";
    import API from "../services/api";
    import {
    FolderIcon,
    CheckCircleIcon,
    ClockIcon,
    UserGroupIcon,
    } from "@heroicons/react/24/outline";
    import CreateUserForm from "../components/CreateUserForm";
    import CreateProjectModal from "../components/CreateProjectModal";
    import StatCard from "../ui/StatCard";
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
        <div className="min-h-screen bg-gray-50 p-6">
        <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage and monitor all projects</p>
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="font-semibold text-gray-900">All Projects</h2>

            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1 text-sm"
            >
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>
            </div>
        </div>

        <div className="flex gap-4 mb-8 flex-wrap">
            <CreateUserForm
            title="Create Developer"
            endpoint="/admin/create-developer"
            />

            <CreateUserForm title="Create Client" endpoint="/admin/create-client" />

            <CreateProjectModal refreshProjects={fetchProjects} />
        </div>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">All Projects</h2>
            </div>

            <div className="overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project Title
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Developer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                    </th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {loading ? (
                    <tr>
                    <td
                        colSpan="4"
                        className="px-6 py-8 text-center text-gray-500"
                    >
                        Loading projects...
                    </td>
                    </tr>
                ) : projects.length === 0 ? (
                    <tr>
                    <td
                        colSpan="4"
                        className="px-6 py-8 text-center text-gray-500"
                    >
                        No projects found
                    </td>
                    </tr>
                ) : (
                    projects.map((project) => (
                    <tr
                        key={project.id}
                        className="hover:bg-gray-50 transition-colors"
                    >
                        <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">
                            {project.title}
                        </div>
                        </td>
                        <td className="px-6 py-4">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}
                        >
                            {project.status}
                        </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                        {project.developer_name || "Not assigned"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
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
