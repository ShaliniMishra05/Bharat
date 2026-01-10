import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import tourRoute from './routes/tours.js';
import userRoute from './routes/users.js';
import authRoute from './routes/auth.js';
import reviewRoute from './routes/reviews.js';
import bookingRoute from './routes/bookings.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

/* ===== CORS CONFIG (WORKS EVERYWHERE) ===== */
const corsOptions = {
    origin: true,           // allows Netlify, Postman, localhost
    credentials: true
};

/* ===== DATABASE CONNECTION ===== */
const connect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB database Connected");
    } catch (err) {
        console.error("MongoDB connection failed:", err);
    }
};

/* ===== MIDDLEWARE ===== */
app.use(express.json());
app.use(cors(corsOptions));
app.use(cookieParser());

/* ===== HEALTH CHECK ===== */
app.get("/", (req, res) => {
    res.send("Backend is running 🚀");
});

/* ===== ROUTES ===== */
app.use('/api/v1/auth', authRoute);
app.use('/api/v1/tours', tourRoute);
app.use('/api/v1/users', userRoute);
app.use('/api/v1/review', reviewRoute);
app.use('/api/v1/booking', bookingRoute);

/* ===== SERVER ===== */
app.listen(port, () => {
    connect();
    console.log(`Server listening on port ${port}`);
});
