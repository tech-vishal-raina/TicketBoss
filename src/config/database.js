const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class DatabaseSingleton {
  constructor() {
    if (!DatabaseSingleton.instance) {
      this.db = null;
      DatabaseSingleton.instance = this;
    }
    return DatabaseSingleton.instance;
  }

  async connect() {
    if (this.db) {
      return this.db;
    }

    return new Promise((resolve, reject) => {
      const dbPath = process.env.DB_PATH || './database.sqlite';
      this.db = new sqlite3.Database(dbPath, (err) => {
        if (err) {
          console.error('Error opening database:', err.message);
          reject(err);
        } else {
          console.log('Connected to SQLite database');
          this.initializeTables().then(() => resolve(this.db)).catch(reject);
        }
      });
    });
  }

  async initializeTables() {
    return new Promise((resolve, reject) => {
      const createEventTable = `
        CREATE TABLE IF NOT EXISTS events (
          eventId TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          totalSeats INTEGER NOT NULL,
          availableSeats INTEGER NOT NULL,
          reservationCount INTEGER DEFAULT 0,
          version INTEGER DEFAULT 0
        )
      `;

      const createReservationTable = `
        CREATE TABLE IF NOT EXISTS reservations (
          reservationId TEXT PRIMARY KEY,
          eventId TEXT NOT NULL,
          partnerId TEXT NOT NULL,
          seats INTEGER NOT NULL,
          status TEXT NOT NULL DEFAULT 'confirmed',
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (eventId) REFERENCES events (eventId)
        )
      `;

      this.db.run(createEventTable, (err) => {
        if (err) return reject(err);
        
        this.db.run(createReservationTable, (err) => {
          if (err) return reject(err);
          
          this.seedEventData().then(resolve).catch(reject);
        });
      });
    });
  }

  async seedEventData() {
    return new Promise((resolve, reject) => {
      const checkEvent = `SELECT eventId FROM events WHERE eventId = ?`;
      
      this.db.get(checkEvent, ['node-meetup-2025'], (err, row) => {
        if (err) return reject(err);
        
        if (!row) {
          const insertEvent = `
            INSERT INTO events (eventId, name, totalSeats, availableSeats, reservationCount, version)
            VALUES (?, ?, ?, ?, ?, ?)
          `;
          
          this.db.run(insertEvent, [
            'node-meetup-2025',
            'Node.js Meet-up',
            500,
            500,
            0,
            0
          ], (err) => {
            if (err) return reject(err);
            console.log('Event data seeded successfully');
            resolve();
          });
        } else {
          resolve();
        }
      });
    });
  }

  getDatabase() {
    return this.db;
  }
}

module.exports = new DatabaseSingleton();
