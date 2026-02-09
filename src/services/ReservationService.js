const Reservation = require('../models/Reservation');
const { v4: uuidv4 } = require('uuid');
const database = require('../config/database');
const EventService = require('./EventService');

class ReservationService {
  constructor() {
    this.db = null;
    this.eventService = new EventService();
  }

  async initialize() {
    this.db = await database.connect();
    await this.eventService.initialize();
  }

  async createReservation(partnerId, seats) {
    const eventId = 'node-meetup-2025';
    
    try {
      const event = await this.eventService.getEvent(eventId);
      
      if (event.availableSeats < seats) {
        throw new Error('Not enough seats left');
      }

      const success = await this.eventService.updateEventWithOptimisticLocking(
        eventId, 
        seats, 
        event.version
      );

      if (!success) {
        throw new Error('Concurrent modification detected or insufficient seats');
      }

      const reservationId = uuidv4();
      const reservation = new Reservation(
        reservationId,
        eventId,
        partnerId,
        seats,
        'confirmed',
        new Date().toISOString()
      );

      await this.saveReservation(reservation);
      
      return reservation;
    } catch (error) {
      throw error;
    }
  }

  async saveReservation(reservation) {
    return new Promise((resolve, reject) => {
      const query = `
        INSERT INTO reservations (reservationId, eventId, partnerId, seats, status, createdAt)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      
      this.db.run(query, [
        reservation.reservationId,
        reservation.eventId,
        reservation.partnerId,
        reservation.seats,
        reservation.status,
        reservation.createdAt
      ], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.lastID);
        }
      });
    });
  }

  async cancelReservation(reservationId) {
    return new Promise((resolve, reject) => {
      const selectQuery = `SELECT * FROM reservations WHERE reservationId = ? AND status = 'confirmed'`;
      
      this.db.get(selectQuery, [reservationId], async (err, row) => {
        if (err) {
          reject(err);
        } else if (!row) {
          reject(new Error('Reservation not found or already cancelled'));
        } else {
          try {
            await this.eventService.releaseSeats(row.eventId, row.seats);
            
            const updateQuery = `UPDATE reservations SET status = 'cancelled' WHERE reservationId = ?`;
            
            this.db.run(updateQuery, [reservationId], function(err) {
              if (err) {
                reject(err);
              } else {
                resolve(this.changes > 0);
              }
            });
          } catch (error) {
            reject(error);
          }
        }
      });
    });
  }

  async getAllReservations() {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT r.* FROM reservations r
        WHERE r.eventId = 'node-meetup-2025'
        ORDER BY r.createdAt DESC
      `;
      
      this.db.all(query, [], (err, rows) => {
        if (err) {
          reject(err);
        } else {
          const reservations = rows.map(row => Reservation.fromRow(row));
          resolve(reservations);
        }
      });
    });
  }

  async getEventSummary() {
    return await this.eventService.getEventSummary('node-meetup-2025');
  }
}

module.exports = ReservationService;
