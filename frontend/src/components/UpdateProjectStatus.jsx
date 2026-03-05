import { useState } from "react";
import API from "../services/api";
import "../styles/UpdateProjectStatus.css"

export default function UpdateProjectStatus({
  projectId,
  currentStatus,
  refresh,
}) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (e) => {
    const newStatus = e.target.value;

    setStatus(newStatus);

    try {
      setLoading(true);

      await API.put("/developer/project-status", {
        project_id: projectId,
        status: newStatus,
      });

      if (refresh) refresh();
    } catch (error) {
      console.error("Status update failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={status}
      onChange={handleChange}
      disabled={loading}
      className="status-select"
    >
      <option value="pending">Pending</option>
      <option value="in_progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
  );
}
