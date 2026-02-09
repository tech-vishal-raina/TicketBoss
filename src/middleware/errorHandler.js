const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.message === 'Not enough seats left') {
    return res.status(409).json({ error: 'Not enough seats left' });
  }

  if (err.message === 'Concurrent modification detected or insufficient seats') {
    return res.status(409).json({ error: 'Concurrent modification detected or insufficient seats' });
  }

  if (err.message === 'Reservation not found or already cancelled') {
    return res.status(404).json({ error: 'Reservation not found or already cancelled' });
  }

  if (err.message === 'Event not found') {
    return res.status(404).json({ error: 'Event not found' });
  }

  if (err.message.includes('is required') || err.message.includes('must be')) {
    return res.status(400).json({ error: err.message });
  }

  res.status(500).json({ error: 'Internal server error' });
};

module.exports = errorHandler;
