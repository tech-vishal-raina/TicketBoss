const express = require('express');
const ReservationController = require('../controllers/reservationController');

const router = express.Router();
const reservationController = new ReservationController();

router.use(async (req, res, next) => {
  if (!reservationController.initialized) {
    await reservationController.initialize();
    reservationController.initialized = true;
  }
  next();
});

router.post('/reservations', (req, res, next) => {
  reservationController.createReservation(req, res, next);
});

router.delete('/reservations/:reservationId', (req, res, next) => {
  reservationController.cancelReservation(req, res, next);
});

router.get('/reservations', (req, res, next) => {
  reservationController.getAllReservations(req, res, next);
});

router.get('/event-summary', (req, res, next) => {
  reservationController.getEventSummary(req, res, next);
});

module.exports = router;
