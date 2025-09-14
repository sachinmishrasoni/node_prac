const express = require('express');
const contactForm = require('../controllers/contact.controllers');
const validate = require('../middlewares/validate.midwr');
const contactSchema = require('../validator/contact.valid')
const contactRoutes = express.Router();

contactRoutes.post('/contact', validate(contactSchema), contactForm);

module.exports = contactRoutes;