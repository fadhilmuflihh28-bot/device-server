const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let allowedDevices = ["SM-A165F", "Samsung A14"]; // isi device yang diizinkan

app.post("/check-device", (req, res) => {
    const deviceName = req.body.deviceName;

    if (allowedDevices.includes(deviceName)) {
        res.json({ status: "allowed" });
    } else {
        res.json({ status: "blocked", message: "Anda terdeteksi menggunakan aplikasi tanpa membayar." });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});