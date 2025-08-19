import { generateToken } from "../lib/utils.js"
import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
// trying to ask user details

export const signup = async (req, res) => {

    const { fullName, email, password } = req.body
    try {

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be atleast 6 characters" })

        }
        if (!email || !password || !fullName) {
            return res.status(400).json({ message: "All fields are required" })
        }
        // hash passwords
        const user = await User.findOne({ email })
        if (user) return res.status(400).json({ message: "email already exst" })
        const salt = await bcrypt.genSalt(10)
        const hash = await bcrypt.hash(password, salt)

        const newUser = new User({
            fullName,
            email,
            password: hash
        })
        if (newUser) {
            // generate a jwt token here when new user is created
            generateToken(newUser._id, res)
            await newUser.save()

            res.status(201).json(
                {
                    _id: newUser._id,
                    fullName: newUser.fullName,
                    email: newUser.email,
                    profilepic: newUser.profilepic
                }
            )
        }
        else {
            return res.status(401).json({ message: "invalid user data" })
        }
    }
    catch (error) {
        console.log("error in signup controller", error.message);
        res.status(500).json({ message: "Internal server error" })
    }

}
export const login = async (req, res) => {
    // we will be checking whether the user is valid to login by checking the values in database
    const { email, password } = req.body
    try {
        const user = await User.findOne({ email })
        if (!user) {
            res.status(500).json({ message: "Invalid credentials" })
        }

        const isCorrect = await bcrypt.compare(password, user.password)
        if (!isCorrect) {
            res.status(500).json({ message: "Invalid Credentials" })
        }

        generateToken(user._id, res)

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilepic: user.profilepic
        })

    }
    catch (error) {
        console.log("error in signup controller", error.message);
        res.status(500).json({ message: "Internal server error" })
    }

}
export const logout = (req, res) => {
    // clearing the cookies
    try {
        res.cookie("jwt", "", { maxAge: 0 })
        res.status(200).json({ message: "Successfully signed out" })
    }

    catch (error) {
        console.log("error in signup controller", error.message);
        res.status(500).json({ message: "Internal server error" })
    }

}

