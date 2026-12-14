import { config } from "../config/config.js"
import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"

async function sendTokenResponse(user, res, message) {
    const token = jwt.sign({
        id: user._id
    }, config.JWT_SECRET)

    res.cookie("token", token)

    return res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            fullName: user.fullname,
            email: user.email,
            role: user.role,
            contact: user.contact
        }
    })
}

const registerController = async(req, res) => {
    try {
        const { email, password, contact, fullname, isSeller } = req.body
        const userExists = await userModel.findOne({ $or: [{ email }, { contact }] })
        if (userExists) {
            return res.status(403).json({
                message: "User already exists with this email"
            })
        }

        const registeredUser = await userModel.create({
            email,
            password,
            contact,
            fullname,
            role: isSeller ? "seller" : "buyer"
        })

        await sendTokenResponse(registeredUser, res, "User registered succesfully")
    } catch (err) {
        console.log(err)
        return res.status(500).json({ message: "Server error" });
    }
}

const loginController = async(req, res) => {
    const { email, password } = req.body
    const user = await userModel.findOne({ email })
    if (!user) {
        return res.status(404).json({
            message: "User with this email does not exists"
        })
    }

    const isMatch = await user.comparePassword(password)

    if (!isMatch) {
        return res.status(400).json({
            message: "Invalid password"
        })
    }

    await sendTokenResponse(user, res, "User logged in succesfully")
}

const loginCallbackController = async(req, res) => {
    console.log(req.user)

    const { id, displayName, emails } = req.user
    const email = emails[0].value

    let user = await userModel.findOne({ email })

    if (!user) {
        user = await userModel.create({ email, fullname: displayName })
    }

    const token = jwt.sign({
        id: user._id
    }, config.JWT_SECRET)

    res.cookie("token", token)

    res.redirect("http://localhost:5173/")
}

export default { registerController, loginController, loginCallbackController }