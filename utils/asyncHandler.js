// utils/asyncHandler.js
// Simple async wrapper for express routes.
// Usage: router.get('/', asyncHandler(controller.fn));
module.exports = (fn) => {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
