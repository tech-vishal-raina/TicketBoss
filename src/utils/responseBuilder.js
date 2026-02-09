class ResponseBuilder {
  constructor() {
    this.response = {};
  }

  success(data, message = 'Success') {
    this.response = {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString()
    };
    return this;
  }

  error(message, code = 'INTERNAL_ERROR', details = null) {
    this.response = {
      success: false,
      message,
      code,
      details,
      timestamp: new Date().toISOString()
    };
    return this;
  }

  build() {
    return this.response;
  }
}

module.exports = ResponseBuilder;
