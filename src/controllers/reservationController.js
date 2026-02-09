const ReservationService = require('../services/ReservationService');
const { ReservationValidationStrategy } = require('../services/ValidationStrategy');

class ReservationController {
  constructor() {
    this.reservationService = new ReservationService();
    this.validationStrategy = new ReservationValidationStrategy();
  }

  async initialize() {
    await this.reservationService.initialize();
  }

  async createReservation(req, res, next) {
    try {
      const validation = this.validationStrategy.validate(req.body);
      
      if (!validation.isValid) {
        return res.status(400).json({ 
          error: 'Validation failed', 
          details: validation.errors 
        });
      }

      const { partnerId, seats } = req.body;
      const reservation = await this.reservationService.createReservation(partnerId, seats);
      
      res.status(201).json({
        reservationId: reservation.reservationId,
        seats: reservation.seats,
        status: reservation.status
      });
    } catch (error) {
      next(error);
    }
  }

  async cancelReservation(req, res, next) {
    try {
      const { reservationId } = req.params;
      
      if (!reservationId) {
        return res.status(400).json({ error: 'reservationId is required' });
      }

      await this.reservationService.cancelReservation(reservationId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async getEventSummary(req, res, next) {
    try {
      const event = await this.reservationService.getEventSummary();
      res.json(event.toJSON());
    } catch (error) {
      next(error);
    }
  }

  async getAllReservations(req, res, next) {
    try {
      const reservations = await this.reservationService.getAllReservations();
      res.json({
        eventId: 'node-meetup-2025',
        reservations: reservations.map(r => r.toJSON())
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ReservationController;
