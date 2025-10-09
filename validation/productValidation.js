// validations/productValidation.js
const Joi = require('joi');

const productSchema = Joi.object({
  productName: Joi.string()
    .max(20)
    .required()
    .messages({
      'string.empty': 'Enter product name',
      'string.max': 'Product name max 20 chars'
    }),
  category: Joi.string()
    .required()
    .messages({ 'string.empty': 'Select a category' }),
  quantity: Joi.number()
    .min(1)
    .required()
    .messages({
      'number.base': 'Quantity must be a number',
      'number.min': 'Quantity must be at least 1'
    }),
  unit: Joi.string()
    .max(10)
    .required()
    .messages({
      'string.empty': 'Enter unit (e.g kg, litre)',
      'string.max': 'Unit max 10 chars'
    }),
  price: Joi.number()
    .min(1)
    .required()
    .messages({
      'number.base': 'Price must be a number',
      'number.min': 'Price must be at least 1'
    }),
  description: Joi.string()
    .max(200)
    .required()
    .messages({
      'string.empty': 'Add product description',
      'string.max': 'Description max 200 chars'
    })
});

module.exports = productSchema;
