// Custom Error Handler Middleware
// Replaces Express's default HTML error page with a JSON response
const errorHandler = (err, req, res, next) => {
  // If status code is 200, change to 500 (Server Error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode);

  res.json({
    message: err.message,
    // Only show stack trace in development mode for debugging
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = { errorHandler };
