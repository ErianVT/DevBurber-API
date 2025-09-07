require('dotenv').config();

console.log("STRIPE_SECRET_KEY:", process.env.STRIPE_SECRET_KEY);

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
module.exports = stripe;

module.exports = {
	dialect: "postgres",
	host: process.env.DB_HOST || "localhost",
	port: process.env.DB_PORT || 5432,
	username: process.env.DB_USER || "postgres",
	password: process.env.DB_PASS || "postgres",
	database: process.env.DB_NAME || "devburger",
	define: {
		timestamps: true,
		underscored: true,
		underscoredAll: true,
	},
};