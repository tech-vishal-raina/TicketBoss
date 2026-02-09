class ValidationStrategy {
  validate(data) {
    throw new Error('validate method must be implemented');
  }
}

class ReservationValidationStrategy extends ValidationStrategy {
  validate(data) {
    const errors = [];
    const maxSeats = 10; // As per problem statement
    
    if (!data.partnerId || typeof data.partnerId !== 'string' || data.partnerId.trim() === '') {
      errors.push('partnerId is required and must be a non-empty string');
    }
    
    if (typeof data.seats !== 'number') {
      errors.push('seats is required and must be a number');
    } else if (data.seats <= 0) {
      errors.push('seats must be greater than 0');
    } else if (data.seats > maxSeats) {
      errors.push(`seats cannot exceed ${maxSeats} per request`);
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

class EventIdValidationStrategy extends ValidationStrategy {
  validate(data) {
    const errors = [];
    
    if (!data.eventId || typeof data.eventId !== 'string' || data.eventId.trim() === '') {
      errors.push('eventId is required and must be a non-empty string');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = {
  ValidationStrategy,
  ReservationValidationStrategy,
  EventIdValidationStrategy
};
