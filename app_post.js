const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

const OFFICIAL_EMAIL = "sushobhit2539.be23@chitkara.edu.in";


const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });



function fibonacciSeries(n) {
    let series = [];
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        series.push(a);
        [a, b] = [b, a + b];
    }
    return series;
}

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
    return (a * b) / gcd(a, b);
}

function lcmOfArray(arr) {
    return arr.reduce((acc, val) => lcm(acc, val));
}

function hcfOfArray(arr) {
    return arr.reduce((acc, val) => gcd(acc, val));
}



app.post("/bfhl", async (req, res) => {
    try {
        const data = req.body;

        if (!data || Object.keys(data).length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                data: "Invalid request format"
            });
        }

        const key = Object.keys(data)[0];
        const value = data[key];

        let result;

        if (key === "fibonacci") {
            result = fibonacciSeries(Number(value));

        } else if (key === "prime") {
            result = value.filter(isPrime);

        } else if (key === "lcm") {
            result = lcmOfArray(value);

        } else if (key === "hcf") {
            result = hcfOfArray(value);

        } else if (key === "AI") {
            const prompt = `Give me a one-word answer for: ${value}`;
            const geminiResponse = await model.generateContent(prompt);
            const text = geminiResponse.response.text().trim();
            result = geminiResponse.response.text().trim().replace(/[^\w\s]/gi, '');

        } else {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                data: "Unsupported key"
            });
        }

        return res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: result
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
