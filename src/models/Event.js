class Event {
  constructor(eventId, name, totalSeats, availableSeats, reservationCount, version) {
    this.eventId = eventId;
    this.name = name;
    this.totalSeats = totalSeats;
    this.availableSeats = availableSeats;
    this.reservationCount = reservationCount;
    this.version = version;
  }

  static fromRow(row) {
    return new Event(
      row.eventId,
      row.name,
      row.totalSeats,
      row.availableSeats,
      row.reservationCount,
      row.version
    );
  }

  toJSON() {
    return {
      eventId: this.eventId,
      name: this.name,
      totalSeats: this.totalSeats,
      availableSeats: this.availableSeats,
      reservationCount: this.reservationCount,
      version: this.version
    };
  }
}

module.exports = Event;
