import { useState } from "react";
import API from "../services/api";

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
      <button
        onClick={() => setOpen(true)}
        className="text-indigo-600 hover:text-indigo-900 text-sm font-medium"
      >
        Add Note
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">

            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-3 text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-lg font-semibold mb-4">
              Add Project Update
            </h2>

            <form onSubmit={submitNote} className="space-y-4">

              <div>
                <label className="text-sm text-gray-600">Note</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  required
                  rows="3"
                  className="w-full border rounded-md px-3 py-2 mt-1"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">
                  Attachment (optional)
                </label>

                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full mt-1 text-sm"
                />
              </div>

              <button
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md"
              >
                {loading ? "Uploading..." : "Submit Update"}
              </button>

            </form>
          </div>
        </div>
      )}
    </>
  );
}