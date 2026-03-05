import { useState } from "react";
import API from "../services/api";
import "../styles/AddProjectNote.css"

export default function AddProjectNote({ projectId, refresh }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const submitNote = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("project_id", projectId);
      formData.append("note", note);

      if (file) {
        formData.append("attachment", file);
      }

      await API.post("/developer/project-update", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setNote("");
      setFile(null);
      setOpen(false);

      if (refresh) refresh();
    } catch (err) {
      console.error("Note upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="note-btn">
        Add Note
      </button>

      {open && (
        <div className="note-modal-overlay">
          <div className="note-modal-card">
            <button onClick={() => setOpen(false)} className="note-close-btn">
              ✕
            </button>

            <h2 className="note-title">Add Project Update</h2>

            <form onSubmit={submitNote} className="note-form">
              <div className="form-group">
                <label>Note</label>

                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  required
                  rows="3"
                  className="note-input"
                />
              </div>

              <div className="form-group">
                <label>Attachment (optional)</label>

                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="note-file-input"
                />
              </div>

              <button disabled={loading} className="note-submit-btn">
                {loading ? "Uploading..." : "Submit Update"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
