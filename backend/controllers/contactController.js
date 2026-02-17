const { body, validationResult } = require('express-validator');

const submitContact = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').notEmpty().withMessage('Message is required'),
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, message } = req.body;

    // Mock saving to database
    console.log('Contact form submitted:', { name, email, message });

    res.json({ message: 'Thank you for your message. We will get back to you soon!' });
  }
];

module.exports = { submitContact };