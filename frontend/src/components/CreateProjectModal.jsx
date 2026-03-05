import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import "../styles/CreateProjectModal.css"
export default function CreateProjectModal({ refreshProjects }) {
  const [open, setOpen] = useState(false);

  const [developers, setDevelopers] = useState([]);
  const [clients, setClients] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    developer_id: "",
    client_id: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      fetchDevelopers();
      fetchClients();
    }
  }, [open]);

  const fetchDevelopers = async () => {
    try {
      const res = await API.get("/admin/developers");
      setDevelopers(res.data);
    } catch (err) {
      console.error("Developer fetch error", err);
    }
  };

  const fetchClients = async () => {
    try {
      const res = await API.get("/admin/clients");
      setClients(res.data);
    } catch (err) {
      console.error("Client fetch error", err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("/admin/create-project", form);

      toast.success("Project created successfully");

      setForm({
        title: "",
        description: "",
        developer_id: "",
        client_id: "",
      });

      setOpen(false);

      if (refreshProjects) refreshProjects();
    } catch (err) {
      console.error(err);
      toast.success("Error creating project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="project-btn">
        + Create Project
      </button>

      {open && (
        <div className="project-modal-overlay">
          <div className="project-modal-card">
            <button
              onClick={() => setOpen(false)}
              className="project-close-btn"
            >
              ✕
            </button>

            <h2 className="project-modal-title">Assign New Project</h2>

            <form onSubmit={handleSubmit} className="project-form">
              <div className="form-group">
                <label>Project Title</label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Description</label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label>Developer</label>

                <select
                  name="developer_id"
                  value={form.developer_id}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option value="">Select Developer</option>

                  {developers.map((dev) => (
                    <option key={dev.id} value={dev.id}>
                      {dev.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Client</label>

                <select
                  name="client_id"
                  value={form.client_id}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option value="">Select Client</option>

                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>

              <button disabled={loading} className="project-submit-btn">
                {loading ? "Creating..." : "Create Project"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
