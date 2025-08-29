
const express = require('express');
const app = express();
const path = require('path');
const hbs = require('hbs');
const fetch = require('node-fetch');

const port = process.env.PORT || 8000;
const hostName = "127.0.0.1";

// Define paths
const viewsPath = path.join(__dirname, '../templates/views');
const partialsPath = path.join(__dirname, '../templates/partials');
const publicPath = path.join(__dirname, '../public');

// Setup handlebars and static path
app.set('view engine', 'hbs');
app.set('views', viewsPath);
hbs.registerPartials(partialsPath);
app.use(express.static(publicPath));

// Routes
app.get("/", (req, res) => {
    res.render('index', { title: "Home Page", name: "saksham" });
});

app.get("/about", (req, res) => {
    res.render('about', { title: "About", name: "saksham sagar" });
});

app.get("/weather", (req, res) => {
    res.render('weather', { title: "Weather" });
});

// Backend weather API
app.get("/weatherapi", async (req, res) => {
    const city = req.query.city;
    if (!city) {
        return res.status(400).send({ error: "City is required" });
    }
    const apiKey = "6b2df089c02456bd5cde4790c310303b";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        res.send({
            name: data.name,
            country: data.sys.country,
            temp: data.main.temp,
            condition: data.weather[0].main
        });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

// 404 route
app.get("*", (req, res) => {
    res.status(404).render('404error', {
        errorMsg: "Oops! Page Not Found"
    });
});

app.listen(port, () => {
    console.log(`Listening on http://${hostName}:${port}`);
});
