const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let sosAlerts = [];

// Save SOS
app.post("/api/sos", (req, res) => {

    const { latitude, longitude } = req.body;

    const alert = {
        id: sosAlerts.length + 1,
        latitude,
        longitude,
        time: new Date().toLocaleString()
    };

    sosAlerts.push(alert);

    console.log("🚨 New SOS Alert");
    console.log(alert);

    res.json({
        success: true,
        message: "SOS Sent Successfully!"
    });

});

// Get all SOS alerts
app.get("/api/sos", (req, res) => {
    res.json(sosAlerts);
});

app.listen(3000, () => {
    console.log("🚀 Civic Guard Server Running");
    console.log("http://localhost:3000");
});