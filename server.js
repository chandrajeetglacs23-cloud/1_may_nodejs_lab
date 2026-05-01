const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
require("dotenv").config();

const Url = require("./models/Url");

const app = express();
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Create short URL
app.post("/shorten", async (req, res) => {
    const { originalUrl } = req.body;

    const shortId = shortid.generate();
    const shortUrl = process.env.BASE_URL + "/" + shortId;

    const url = new Url({
        originalUrl,
        shortId,
        shortUrl
    });

    await url.save();
    res.json(url);
});

// Redirect
app.get("/:shortId", async (req, res) => {
    const url = await Url.findOne({ shortId: req.params.shortId });

    if (url) {
        return res.redirect(url.originalUrl);
    } else {
        return res.send("Not found");
    }
});

app.listen(process.env.PORT, () => {
    console.log("Server running...");
});