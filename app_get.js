const express = require("express");
const bodyParser = require("body-parser");

const app=express();
const PORT=5001;

app.use(bodyParser.json());

const OFFICIAL_EMAIL = "sushobhit2539.be23@chitkara.edu.in";

app.get("/health", async (req, res) => {
    try{
       return res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
        });

    } catch (error) {
        return res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            data: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
