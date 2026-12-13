# BMI Calculator (Node.js + Express)

**Name:** Shadyzhev Islam
**Group:** SE-2509

## Objective

The goal of this assignment is to build a simple BMI (Body Mass Index) calculator web application using Node.js and Express. The user enters weight and height in an HTML form, the server calculates the BMI and shows the result on the page with a category: underweight, normal weight, overweight or obese.

## Step 1: Create the Node.js project

I created a project folder `BMI-Calc` and opened it in IntelliJ IDEA. In the terminal I ran `npm init -y` to create `package.json` and `npm install express` to install the Express library. After that I created `app.js` and the `public` folder with `index.html` and `style.css`.

![Project structure](screenshots/step1-structure.png)

## Step 2: Create the Express server

In `app.js` I created an Express server that listens on port 3000. I added `express.urlencoded({ extended: true })` so that the data from the POST form is available in `req.body`, and `express.static('public')` to serve the CSS file.

The route `GET /` sends the file `public/index.html` with the form. The route `POST /calculate-bmi` reads the weight and height, validates them, calculates the BMI and sends the result.

![app.js code](screenshots/step2-appjs.png)

The server is started with `node app.js`:

![Server is running](screenshots/step2-server-running.png)

## Step 3: Create the HTML form (GET /)

The form in `index.html` has two input fields: weight (kg) and height (cm). It sends the data to `/calculate-bmi` using the POST method. The `viewport` meta tag is added to make the page work on mobile screens.

![index.html code](screenshots/step3-indexhtml.png)

## Step 4: BMI calculation (POST /calculate-bmi)

The height is entered in centimeters, so the server divides it by 100 to get meters. Then the BMI is calculated with the formula:

BMI = weight (kg) / height (m)²

The category is chosen with `if / else if`:

- Underweight: BMI < 18.5
- Normal weight: 18.5 <= BMI < 25
- Overweight: 25 <= BMI < 30
- Obese: BMI >= 30

The result (BMI value and category) is shown on the web page.

## Step 5: Input validation

Validation is done in two places:

- **Client side:** the function `check()` in `index.html` shows an `alert` if weight or height is not a positive number, and the form is not sent.
- **Server side:** the server checks that both values are finite numbers and strictly greater than 0 (`Number.isFinite`, `> 0`). If not, it returns the message "Invalid input! Enter positive numbers."

![Alert for invalid input](screenshots/step5-alert.png)

## Step 6: Styling and color-coded result

In `style.css` I styled the layout, input fields and button. The result box has a different color depending on the category:

- Underweight: light blue
- Normal weight: green
- Overweight: yellow
- Obese: red

The layout is responsive: the box uses `max-width` and centers itself, and the inputs take 100% of the width.

![style.css code](screenshots/step6-stylecss.png)

Underweight result:

![Underweight](screenshots/step6-underweight.png)

Normal weight result:

![Normal weight](screenshots/step6-normal.png)

Obese result:

![Obese](screenshots/step6-obese.png)

## How to run

```
npm install
node app.js
```

Then open http://localhost:3000 in the browser.

## Summary

In this assignment I built a BMI calculator with Node.js and Express. First I created the project and installed Express. Then I wrote the server with two routes: `GET /` for the form and `POST /calculate-bmi` for the calculation. After that I added validation on the client and on the server, and finally I made the page look clean with CSS and colors for each category.

The most important things I learned: how GET and POST requests work, how Express routes and middleware work, why `package.json` is needed, and why the data must be validated on the server and not only in the browser.
