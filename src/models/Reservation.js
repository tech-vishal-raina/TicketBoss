class Reservation {
  constructor(reservationId, eventId, partnerId, seats, status, createdAt) {
    this.reservationId = reservationId;
    this.eventId = eventId;
    this.partnerId = partnerId;
    this.seats = seats;
    this.status = status;
    this.createdAt = createdAt;
  }

  static fromRow(row) {
    return new Reservation(
      row.reservationId,
      row.eventId,
      row.partnerId,
      row.seats,
      row.status,
      row.createdAt
    );
  }

  toJSON() {
    return {
      reservationId: this.reservationId,
      eventId: this.eventId,
      partnerId: this.partnerId,
      seats: this.seats,
      status: this.status,
      createdAt: this.createdAt
    };
  }
}

module.exports = Reservation;
