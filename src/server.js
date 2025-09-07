import app from "./app";

require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)

module.exports = stripe;

app.listen(3001, () => console.log("Server is running at port 3001..."));
