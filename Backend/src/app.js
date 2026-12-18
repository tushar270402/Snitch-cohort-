import cookieParser from "cookie-parser"
import express, { urlencoded } from "express"
import morgan from "morgan"
import authRouter from "./routes/auth.routes.js"
import productRouter from "./routes/product.routes.js"
import cors from "cors"
import { Strategy as GoogleStrategy } from "passport-google-oauth20"
import passport from "passport"
import { config } from "./config/config.js"

const app = express()

app.use(morgan("dev"))
app.use(express.json())
app.use(urlencoded({ extended: true }))
app.use(cookieParser())
    // app.use(cors({
    //     origin: "http://localhost:5173",
    //     method: ["GET", "POST", "PATCH", "DELETE"],
    //     credentials: true
    // }))
app.use(passport.initialize())

passport.use(new GoogleStrategy({
    clientID: config.GOOGLE_CLIENT_ID,
    clientSecret: config.GOOGLE_CLIENT_SECRET,
    callbackURL: config.GOOGLE_CALLBACK_URL
}, (accessToke, refreshToken, profile, done) => {
    return done(null, profile)
}))

app.get("/", (req, res) => {
    res.send("Snitch is Working")
})

app.use("/api/auth", authRouter)
app.use("/api/product", productRouter)

export default app