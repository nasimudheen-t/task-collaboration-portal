import { useState } from "react";
import API from "../services/api";
import { toast } from "react-hot-toast";
import "../styles/CreateUserForm.css";

export default function CreateUserForm({ title, endpoint }) {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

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

      await API.post(endpoint, form);
      toast.success(`${title} created successfully`);
      setForm({
        name: "",
        email: "",
        password: "",
      });

      setOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Error creating user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className="create-btn">
        + {title}
      </button>

      {open && (
        <div className="modal-overlay">
          <div className="modal-card">
            <button onClick={() => setOpen(false)} className="modal-close">
              ✕
            </button>

            <h2 className="modal-title">{title}</h2>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>

              <div className="form-group">
                <label>Password</label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="input-field"
                />
              </div>

              <button type="submit" disabled={loading} className="submit-btn">
                {loading ? "Creating..." : "Create"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
