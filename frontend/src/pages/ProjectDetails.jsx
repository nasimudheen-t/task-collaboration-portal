import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  ArrowLeftIcon,
  PaperClipIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";

export default function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const res = await API.get(`/client/project-updates/${id}`);
        setUpdates(res.data);
      } catch (error) {
        console.error("Error fetching updates:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUpdates();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Project Updates
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Track all project progress and communications
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-pulse text-gray-400">
              Loading updates...
            </div>
          </div>
        ) : updates.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PhotoIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No updates yet
            </h3>
            <p className="text-gray-500">
              Check back later for project progress updates
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {updates.map((update, index) => (
              <div
                key={update.id}
                className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-semibold">
                      U{index + 1}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                        Update #{updates.length - index}
                      </span>
                      <span className="text-xs text-gray-400">
                        {new Date(update.created_at).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-4">
                      {update.note}
                    </p>

                    {update.attachment && (
                      <div className="mt-4">
                        <div className="flex items-center gap-2 mb-2">
                          <PaperClipIcon className="w-4 h-4 text-gray-400" />
                          <span className="text-xs text-gray-500">
                            Attachment
                          </span>
                        </div>
                        <img
                          src={`http://localhost:5000/uploads/${update.attachment}`}
                          alt="attachment"
                          className="rounded-xl border border-gray-200 max-w-sm w-full hover:opacity-90 transition-opacity cursor-pointer"
                          onClick={() =>
                            window.open(
                              `http://localhost:5000/uploads/${update.attachment}`,
                              "_blank",
                            )
                          }
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
