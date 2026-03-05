import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import {
  ArrowLeftIcon,
  PaperClipIcon,
  PhotoIcon,
} from "@heroicons/react/24/outline";

import "../styles/ProjectDetails.css";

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
  <div className="project-page">
  <div className="project-container">

    <div className="project-header">
      <button
        onClick={() => navigate(-1)}
        className="back-button"
      >
        <ArrowLeftIcon className="icon-small" />
      </button>

      <div>
        <h1 className="page-title">Project Updates</h1>
        <p className="page-subtitle">
          Track all project progress and communications
        </p>
      </div>
    </div>

    {loading ? (
      <div className="loading-container">
        <div className="loading-text">Loading updates...</div>
      </div>
    ) : updates.length === 0 ? (
      <div className="empty-card">
        <div className="empty-icon">
          <PhotoIcon className="icon-large" />
        </div>

        <h3 className="empty-title">No updates yet</h3>

        <p className="empty-text">
          Check back later for project progress updates
        </p>
      </div>
    ) : (
      <div className="updates-list">
        {updates.map((update, index) => (
          <div key={update.id} className="update-card">

            <div className="update-content">

              <div className="update-avatar">
                <span className="avatar-text">
                  U{index + 1}
                </span>
              </div>

              <div className="update-body">

                <div className="update-meta">
                  <span className="update-badge">
                    Update #{updates.length - index}
                  </span>

                  <span className="update-date">
                    {new Date(update.created_at).toLocaleDateString()}
                  </span>
                </div>

                <p className="update-note">
                  {update.note}
                </p>

                {update.attachment && (
                  <div className="attachment-section">

                    <div className="attachment-label">
                      <PaperClipIcon className="icon-tiny" />
                      <span>Attachment</span>
                    </div>

                    <img
                      src={`http://localhost:5000/uploads/${update.attachment}`}
                      alt="attachment"
                      className="attachment-image"
                      onClick={() =>
                        window.open(
                          `http://localhost:5000/uploads/${update.attachment}`,
                          "_blank"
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
