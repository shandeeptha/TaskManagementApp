 const express = require("express");
const router = express.Router();
const { sql, config } = require("../db");

console.log("My New Task Route Loaded");


router.post("/addtask", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    const { title, description, status, userId } = req.body;

    console.log("TITLE:", title);
    console.log("DESCRIPTION:", description);
    console.log("STATUS:", status);
    console.log("USERID:", userId);

    let pool = await sql.connect(config);

    await pool.request()
      .input("title", sql.VarChar(50), title)
      .input("description", sql.VarChar(100), description)
      .input("status", sql.VarChar(20), status)
      .input("userId", sql.Int, parseInt(userId))
      .query(`
        INSERT INTO Tasks (Title, Description, Status, UserID)
        VALUES (@title, @description, @status, @userId)
      `);

    res.json({ message: "Task Added" });

  } catch (error) {
    console.log("ADD TASK ERROR:", error);
    res.status(500).json({ message: "Error adding task" });
  }
});


router.get("/tasks", async (req, res) => {
  try {
    let pool = await sql.connect(config);

    let result = await pool.request().query(`
      SELECT * FROM Tasks
    `);

    res.json(result.recordset);

  } catch (error) {
    console.log("GET TASKS ERROR:", error);
    res.status(500).json({ message: "Error fetching tasks" });
  }
});


router.delete("/delete/:id", async (req, res) => {
  try {
    let pool = await sql.connect(config);

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        DELETE FROM Tasks WHERE TaskID = @id
      `);

    res.json({ message: "Task Deleted" });

  } catch (error) {
    console.log("DELETE ERROR:", error);
    res.status(500).json({ message: "Error deleting task" });
  }
});


router.put("/update/:id", async (req, res) => {
  try {
    let pool = await sql.connect(config);

    await pool.request()
      .input("id", sql.Int, req.params.id)
      .query(`
        UPDATE Tasks
        SET Status = 'Completed'
        WHERE TaskID = @id
      `);

    res.json({ message: "Task Updated" });

  } catch (error) {
    console.log("UPDATE ERROR:", error);
    res.status(500).json({ message: "Error updating task" });
  }
});

module.exports = router;