import { useEffect, useState } from "react";
import API from "../services/api";

export default function ProjectLatestUpdate({ projectId }) {
  const [update, setUpdate] = useState(null);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const res = await API.get(`/client/project-updates/${projectId}`);

        if (res.data.length > 0) {
          setUpdate(res.data[0]); // latest update
        }
      } catch (err) {
        console.error("Update fetch error", err);
      }
    };

    fetchUpdates();
  }, [projectId]);

  if (!update) return <span className="text-xs text-gray-400">No updates</span>;

  return (
    <div className="flex items-center gap-2">
      {update.attachment && (
        <img
          src={update.attachment}
          alt="update"
          className="w-8 h-8 rounded object-cover"
        />
      )}

      <span className="text-xs text-gray-600 line-clamp-2 max-w-[120px]">
        {update.note}
      </span>
    </div>
  );
}