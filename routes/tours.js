import express from 'express';

import {
  createTour,
  deleteTour,
  getSingleTour,
  getAllTour,
  updateTour,
  getTourBySearch,
  getFeaturedTour,
  getTourCount
} from './../controllers/tourController.js';

import { verifyAdmin } from '../utils/verifyToken.js';

const router = express.Router();

/* ===== SEARCH & FILTER ROUTES (MUST COME FIRST) ===== */
router.get('/search/getTourBySearch', getTourBySearch);
router.get('/search/getFeaturedTours', getFeaturedTour);
router.get('/search/getTourCount', getTourCount);

/* ===== CRUD ROUTES ===== */

// create new tour (ADMIN)
router.post('/', verifyAdmin, createTour);

// update tour (ADMIN)
router.put('/:id', verifyAdmin, updateTour);

// delete tour (ADMIN)
router.delete('/:id', verifyAdmin, deleteTour);

// get all tours
router.get('/', getAllTour);

// get single tour (MUST BE LAST)
router.get('/:id', getSingleTour);

export default router;
