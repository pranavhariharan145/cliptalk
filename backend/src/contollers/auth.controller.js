import User from "../models/user.model.js"
import bcrypt from "bcryptjs"
// trying to ask user details
export const signup = async (req, res) =>
{
    res.send("signup route")
    const {fullName,email,password} = req.body
    try{
        // hash passwords
        if(password.length < 6)
        {
            return res.status(400).json({message: "Password must be atleast 6 characters"})
            
        }
        const user = await User.findOne({email})
        if (user) return res.status(400).json({message: "email already exst"})
        const salt = await bcrypt.genSalt(10)
        const hash = await bcrypt.hash(password, salt)
        
        const newUser = new User({
            fullName,
            email,
            password : hash
        })
        if(newUser)
        {
            
        }
        else
        {
            res.status(400).json({message: "invalid user data"})
        }
    }
    catch(error)
    {

    }

}
export const login = (req, res) =>
{
    res.send("login route")
}
export const logout = (req, res) =>
{
    res.send("logout route")
}

