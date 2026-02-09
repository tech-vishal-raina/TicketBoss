const Event = require('../models/Event');
const database = require('../config/database');

class EventService {
  constructor() {
    this.db = null;
  }

  async initialize() {
    this.db = await database.connect();
  }

  async getEvent(eventId) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM events WHERE eventId = ?`;
      
      this.db.get(query, [eventId], (err, row) => {
        if (err) {
          reject(err);
        } else if (!row) {
          reject(new Error('Event not found'));
        } else {
          resolve(Event.fromRow(row));
        }
      });
    });
  }

  async updateEventWithOptimisticLocking(eventId, seatsToReserve, currentVersion) {
    return new Promise((resolve, reject) => {
      const query = `
        UPDATE events 
        SET availableSeats = availableSeats - ?,
            reservationCount = reservationCount + ?,
            version = version + 1
        WHERE eventId = ? AND version = ? AND availableSeats >= ?
      `;
      
      this.db.run(query, [seatsToReserve, seatsToReserve, eventId, currentVersion, seatsToReserve], function(err) {
        if (err) {
          reject(err);
        } else if (this.changes === 0) {
          reject(new Error('Concurrent modification detected or insufficient seats'));
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }

  async releaseSeats(eventId, seatsToRelease) {
    return new Promise((resolve, reject) => {
      const query = `
        UPDATE events 
        SET availableSeats = availableSeats + ?,
            reservationCount = reservationCount - ?
        WHERE eventId = ?
      `;
      
      this.db.run(query, [seatsToRelease, seatsToRelease, eventId], function(err) {
        if (err) {
          reject(err);
        } else {
          resolve(this.changes > 0);
        }
      });
    });
  }

  async getEventSummary(eventId) {
    return new Promise((resolve, reject) => {
      const query = `SELECT * FROM events WHERE eventId = ?`;
      
      this.db.get(query, [eventId], (err, row) => {
        if (err) {
          reject(err);
        } else if (!row) {
          reject(new Error('Event not found'));
        } else {
          resolve(Event.fromRow(row));
        }
      });
    });
  }
}

module.exports = EventService;
