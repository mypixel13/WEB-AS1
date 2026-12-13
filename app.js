const express = require('express');
const path = require('path');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height) / 100;

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.send('<link rel="stylesheet" href="/style.css">' +
            '<div class="box"><p class="error">Invalid input! Enter positive numbers.</p>' +
            '<a href="/">Back</a></div>');
    }

    const bmi = weight / (height * height);
    let category, color;

    if (bmi < 18.5) {
        category = 'Underweight'; color = 'underweight';
    } else if (bmi < 25) {
        category = 'Normal weight'; color = 'normal';
    } else if (bmi < 30) {
        category = 'Overweight'; color = 'overweight';
    } else {
        category = 'Obese'; color = 'obese';
    }

    res.send('<link rel="stylesheet" href="/style.css">' +
        '<div class="box"><p class="' + color + '">Your BMI: ' + bmi.toFixed(1) +
        ' - ' + category + '</p><a href="/">Back</a></div>');
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});