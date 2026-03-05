import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "nasim",
  password: "1234",
  database: "task_collaboration_portal"
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed", err);
  } else {
    console.log("MySQL Connected");
  }
});