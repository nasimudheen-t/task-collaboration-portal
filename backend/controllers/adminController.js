import { db } from "../config/db.js";
import bcrypt from "bcrypt";

// Developer
export const createDeveloper = async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

  db.query(sql, [name, email, hashedPassword, "developer"], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Developer created successfully" });
  });
};

// Client
export const createClient = async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

  db.query(sql, [name, email, hashedPassword, "client"], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Client created successfully" });
  });
};

// Project
export const createProject = (req, res) => {
  const { title, description, developer_id, client_id } = req.body;

  const sql =
    "INSERT INTO projects (title,description,developer_id,client_id) VALUES (?,?,?,?)";

  db.query(
    sql,
    [title, description, developer_id, client_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({ message: "Project created successfully" });
    },
  );
};

// All Projects
export const getProjects = (req, res) => {
  const { status } = req.query;

  let sql = `
  SELECT
  projects.*,
  d.name AS developer_name,
  c.name AS client_name
  FROM projects
  LEFT JOIN users d ON projects.developer_id = d.id
  LEFT JOIN users c ON projects.client_id = c.id
  `;

  if (status) {
    sql += " WHERE projects.status = ?";
  }

  db.query(sql, status ? [status] : [], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

// counts
export const getDashboardStats = (req, res) => {
  const stats = {};

  const queries = {
    developers: "SELECT COUNT(*) as count FROM users WHERE role='developer'",
    clients: "SELECT COUNT(*) as count FROM users WHERE role='client'",
    projects: "SELECT COUNT(*) as count FROM projects",
    completed:
      "SELECT COUNT(*) as count FROM projects WHERE status='completed'",
    pending: "SELECT COUNT(*) as count FROM projects WHERE status='pending'",
  };

  db.query(queries.developers, (err, devResult) => {
    stats.total_developers = devResult[0].count;

    db.query(queries.clients, (err, clientResult) => {
      stats.total_clients = clientResult[0].count;

      db.query(queries.projects, (err, projResult) => {
        stats.total_projects = projResult[0].count;

        db.query(queries.completed, (err, compResult) => {
          stats.completed_projects = compResult[0].count;

          db.query(queries.pending, (err, pendResult) => {
            stats.pending_projects = pendResult[0].count;

            res.json(stats);
          });
        });
      });
    });
  });
};

export const getDevelopers = (req, res) => {
  const sql = `
    SELECT id, name 
    FROM users 
    WHERE role = 'developer'
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

export const getClients = (req, res) => {
  const sql = `
    SELECT id, name 
    FROM users 
    WHERE role = 'client'
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};
