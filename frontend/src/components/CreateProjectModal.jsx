import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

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
      <button
        onClick={() => setOpen(true)}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow-sm text-sm"
      >
        + Create Project
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-3 text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-5">Assign New Project</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-gray-600">Project Title</label>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-md px-3 py-2 mt-1"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full border rounded-md px-3 py-2 mt-1"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Developer</label>
                <select
                  name="developer_id"
                  value={form.developer_id}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-md px-3 py-2 mt-1"
                >
                  <option value="">Select Developer</option>
                  {developers.map((dev) => (
                    <option key={dev.id} value={dev.id}>
                      {dev.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm text-gray-600">Client</label>
                <select
                  name="client_id"
                  value={form.client_id}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-md px-3 py-2 mt-1"
                >
                  <option value="">Select Client</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-md"
              >
                {loading ? "Creating..." : "Create Project"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
