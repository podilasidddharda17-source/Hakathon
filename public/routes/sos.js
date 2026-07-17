const express = require("express");
const router = express.Router();
const db = require("../db");

// Save SOS
router.post("/", (req, res) => {

    const { latitude, longitude } = req.body;

    const sql = "INSERT INTO sos_alerts(latitude, longitude) VALUES(?, ?)";

    db.query(sql, [latitude, longitude], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        res.json({
            success: true,
            message: "🚨 SOS Sent Successfully!"
        });

    });

});

// Get all SOS Alerts
router.get("/", (req, res) => {

    db.query("SELECT * FROM sos_alerts ORDER BY id DESC", (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

module.exports = router;