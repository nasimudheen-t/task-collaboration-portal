import { db } from "../config/db.js";

export const getClientProjects = (req, res) => {

  const clientId = req.user.id;

  const sql = `
  SELECT
  projects.id,
  projects.title,
  projects.description,
  projects.status,
  projects.created_at,
  users.name AS developer_name
  FROM projects
  LEFT JOIN users ON projects.developer_id = users.id
  WHERE client_id = ?
  `;

  db.query(sql, [clientId], (err, result) => {

    if (err) return res.status(500).json(err);

    res.json(result);

  });

};


export const getProjectUpdates = (req, res) => {

  const { projectId } = req.params;

  const sql = `
  SELECT *
  FROM project_updates
  WHERE project_id = ?
  ORDER BY created_at DESC
  `;

  db.query(sql, [projectId], (err, result) => {

    if (err) return res.status(500).json(err);

    res.json(result);

  });

};