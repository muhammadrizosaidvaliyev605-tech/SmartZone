import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const SignUp = async (req, res) => {
  try {
    const { name, surname, email, password, role } = req.body;
    console.log(name);
    
    const findUser = await User.findOne({ email });
    
    
    if (findUser) {
      return res.status(400).json({
        message: `Bu ${email} email mavjud`
      });
    }

    const hashPassword = await bcrypt.hash(password, 16);

    
    const isRole = role === "admin" ? "admin" : "user";

    const newUser = new User({
      name,
      surname,
      email,
      role: isRole,
      password: hashPassword
    });

    await newUser.save();

    const token = jwt.sign(
      {
        id: newUser._id,
        name,
        surname,
        role: isRole
      },
      process.env.JWT_SECRET
    );

    return res.status(201).json({
      message: "Ro'yhatdan o'tdingiz",
      user: {
        id: newUser._id,
        name,
        surname,
        email,
        role: isRole
      },
      token
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      message: "Server xatosi"
    });
  }
};
