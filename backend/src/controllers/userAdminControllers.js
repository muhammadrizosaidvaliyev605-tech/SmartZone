import bcrypt from 'bcrypt'
import User from "../models/userModel.js";

// ❗ User qo'shish
export const createUser = async (req, res) => {
  try {
    const { name, surname, email, password, role } = req.body;

    if (!name || !surname || !email || !password) {
      return res.status(400).json({ message: "Barcha maydonlar majburiy" });
    }

    // email mavjudligini tekshirish
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Bu email bilan user mavjud" });
    }

    // password hash qilish
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      surname,
      email,
      password: hashedPassword,
      role: role || "user", // default role
    });

    const userToReturn = newUser.toObject();
    delete userToReturn.password; // password qaytmasin

    return res.status(201).json({
      message: "User yaratildi",
      user: userToReturn,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi", error: err.message });
  }
};

// ❗ Barcha userlarni olish
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return res.status(200).json({
      message: "Userlar olindi",
      users,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi", error: err.message });
  }
};

// ❗ User yangilash
export const updateUser = async (req, res) => {
  try {
    const { name, surname, email, password, role } = req.body;
    const id = req.params.id;

    const updateData = { name, surname, email, role };

    if (password && password.trim() !== "") {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User topilmadi" });
    }

    return res.status(200).json({
      message: "User yangilandi",
      user: updatedUser,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi", error: err.message });
  }
};

// ❗ User o'chirish
export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User topilmadi yoki o‘chirilmadi" });
    }

    return res.status(200).json({ message: "User o‘chirildi" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi", error: err.message });
  }
};
