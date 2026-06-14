 const express = require("express");
const router = express.Router();
const { sql, config } = require("../db");

console.log("Auth Route Loaded");

router.get("/test", (req, res) => {
  res.send("Auth Route Working");
});


router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let pool = await sql.connect(config);

    await pool.request().query(`
      INSERT INTO Users (Name, Email, Password)
      VALUES ('${name}', '${email}', '${password}')
    `);

    res.json({
      message: "User Registered Successfully"
    });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({
      message: "Registration Failed"
    });
  }
});


router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    let pool = await sql.connect(config);

    let result = await pool.request().query(`
      SELECT * FROM Users
      WHERE Email='${email}' AND Password='${password}'
    `);

    if (result.recordset.length > 0) {
      res.json({
        message: "Login Successful"
      });
    } else {
      res.json({
        message: "Invalid Login"
      });
    }

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({
      message: "Login Failed"
    });
  }
});

module.exports = router;