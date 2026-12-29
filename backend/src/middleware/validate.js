import { validationResult } from 'express-validator';
import { badRequest } from '../utils/ApiError.js';

export function validateRequest(req, _res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((e) => ({
      field: e.path || e.param,
      message: e.msg,
    }));
    return next(badRequest(formatted[0]?.message || 'Validation failed.', 'VALIDATION_ERROR', formatted));
  }
  return next();
}
