import { body,validationResult } from "express-validator";


function validate(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
}

const validateRegistration = [
    body('username').notEmpty().withMessage('Username is required'),
    body('fullName').optional().isString().withMessage('Full name must be a string'),
    body('email').isEmail().withMessage('Invalid email address'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    validate
];

export default validateRegistration;