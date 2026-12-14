import { body, validationResult } from "express-validator"

export function validateRequest(req, res, next) {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    next()
}

export const validateregisterUser = [
    body("email").isEmail().withMessage("Invalid Email"),
    body("contact").notEmpty().withMessage("Contact is required")
    .matches(/^\d{10}$/).withMessage("Contact must be a 10-digit number"),
    body("password").isLength({ min: 6 }).withMessage("Password must be atleast of 6 characters"),
    body("fullname").notEmpty().withMessage("fullname is required"),
    validateRequest
]

export const validateLoginUser = [
    body("email").isEmail().withMessage("Invalid Email"),
    body("password").isLength({ min: 6 }).withMessage("Password must be atleast of 6 characters"),
]