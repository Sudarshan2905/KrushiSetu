const Joi = require('joi');

const signupSchema = Joi.object({
  username: Joi.string()
    .min(3)
    .max(30)
    .required()
    .messages({
      'string.empty': 'Username is required',
      'string.min': 'Username must be at least 3 characters',
    }),

  mobile: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required()
    .messages({
      'string.empty': 'Mobile number is required',
      'string.pattern.base': 'Mobile number must be 10 digits',
    }),

  email: Joi.string()
    .email({ tlds: { allow: false } })
    .allow('')
    .messages({
      'string.email': 'Email must be a valid email address',
    }),

  city: Joi.string()
    .min(2)
    .required()
    .messages({
      'string.empty': 'City is required',
      'string.min': 'City must be at least 2 characters',
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      'string.empty': 'Password is required',
      'string.min': 'Password must be at least 6 characters',
    }),

  confirm_password: Joi.any()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords does not match',
      'any.required': 'Confirm password is required',
    }),

  role: Joi.string()
    .valid('farmer', 'customer')
    .required()
    .messages({
      'any.only': 'Role must be either farmer or customer',
      'string.empty': 'Role is required',
    }),

  terms: Joi.boolean()
    .valid(true)
    .required()
    .messages({
      'any.only': 'You must accept the Terms & Conditions',
    }),
});

module.exports = signupSchema;
