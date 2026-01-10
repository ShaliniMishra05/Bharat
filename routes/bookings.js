import express from "express";
import {
  createBooking,
  getBooking,
  getAllBooking
} from "../controllers/bookingControlelr.js";

import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

/* ===== ADMIN ROUTES ===== */
// get all bookings (ADMIN only)
router.get("/", verifyAdmin, getAllBooking);

/* ===== USER ROUTES ===== */
// create booking
router.post("/", verifyUser, createBooking);

// get single booking
router.get("/:id", verifyUser, getBooking);

export default router;
