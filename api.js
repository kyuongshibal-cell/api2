const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TEMP database (replace with MongoDB later)
let keys = {
    "KEY-ABC123": true,
    "KEY-TEST123": true
};

// VALIDATE KEY
app.get("/validate", (req, res) => {
    const key = req.query.key;

    if (!key) {
        return res.json({ valid: false, message: "No key provided" });
    }

    if (keys[key]) {
        return res.json({ valid: true });
    } else {
        return res.json({ valid: false });
    }
});

// OPTIONAL: generate test key
app.get("/generate", (req, res) => {
    const key = "KEY-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    keys[key] = true;

    res.json({ key });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("API running on port", PORT);
});