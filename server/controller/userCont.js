import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'



export const registerUser = async (req, res) => {
    try {


        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All field Are Required" })
        }

        const userExit = await User.findOne({ email })
        if (userExit) {
            return res.status(401).json({
                message: "User Already Exist"
            });

        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword

        });
        await newUser.save();

        return res.status(201).json({
            message: "User Registered Successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;


        if(!email||!password){
            return res.status(400).json({message:'All Field Are Required'})
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                message: "User Not Found"
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(401).json({
                message: 'Passwrod is Incorrect'
            })
        }
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token, // ✅ VERY IMPORTANT
        });
    }
    catch (error) {
        console.log(error)
        return res.status(500).json({message:'Failed To Login User' })
    }
}