import Router from "express"
import { validateRequest } from "../validators/auth.validator.js"
import authController from "../controllers/auth.controller.js"
import passport from "passport"

const router = Router()

router.post("/register", validateRequest, authController.registerController)
router.post("/login", validateRequest, authController.loginController)
router.get("/google",
    passport.authenticate("google", { scope: ["profile", "email"] }))

router.get("/google/callback",
    passport.authenticate("google", { session: false }),
    authController.loginCallbackController
)

export default router