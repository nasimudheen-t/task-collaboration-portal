import { db } from "../config/db.js";

export const getDeveloperProjects = (req, res) => {
  const developerId = req.user.id;
  console.log(developerId);
  

  const sql = `
  SELECT * FROM projects
  WHERE developer_id = ?
  `;

  db.query(sql, [developerId], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

export const updateProjectStatus = (req, res) => {
  const { project_id, status } = req.body;

  const sql = `
  UPDATE projects
  SET status = ?
  WHERE id = ?
  `;

  db.query(sql, [status, project_id], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Project status updated" });
  });
};

export const addProjectUpdate = (req, res) => {
  const { project_id, note } = req.body;
  console.log(project_id)
  const attachment = req.file ? req.file.filename : null;

  const sql = `
  INSERT INTO project_updates (project_id,note,attachment)
  VALUES (?,?,?)
  `;

  db.query(sql, [project_id, note, attachment], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({ message: "Update added successfully" });
  });
};