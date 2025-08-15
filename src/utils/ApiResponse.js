class ApiResponse {
  static success(data = null, message = 'Success') {
    return {
      status: 200,
      message,
      data,
    };
  }

  static fail(message = 'Error', status = 500, meta = undefined) {
    const res = {
      status,
      message,
    };
    if (meta) res.meta = meta;
    return res;
  }
}

module.exports = { ApiResponse };
