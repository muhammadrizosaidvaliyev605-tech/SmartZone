import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import bcrypt from "bcrypt";

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(email,password);
    
    if (!email || !password) {
      return res.status(400).json({
        message: "Email va password majburiy"
      });
    }

    const findUser = await User.findOne({ email });
    
    if (!findUser) {
      
      return res.status(400).json({
        message: `Bu ${email} email ro‘yxatdan o‘tilmagan`
      });
    }

    const isCheckPassword = await bcrypt.compare(
      password,
      findUser.password
    );
    

    if (!isCheckPassword) {
      console.log(isCheckPassword);
      
      return res.status(400).json({
        message: "Password noto‘g‘ri"
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT_SECRET topilmadi"
      });
    }

    const token = jwt.sign(
      {
        id: findUser._id,
        role: findUser.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Successful login",
      user: {
        id: findUser._id,
        name: findUser.name,
        surname: findUser.surname,
        email: findUser.email,
        role: findUser.role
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
