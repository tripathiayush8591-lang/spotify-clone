import { User } from "../models/user.js";
import generateToken from "../utils/generateToken.js";
import TryCatch from "../utils/TryCatch";
import bcrypt from "bcrypt";


export const registerUser = TryCatch(async (req, res) => {
   const { name, email, password } = req.body

   let user = await User.findOne({ email })

   if (user)
      return res.status(400).json({ message: "User already exists" });

   const hashedPassword = await bcrypt.hash(password, 10);
   user = await User.create({
      name,
      email,
      password: hashedPassword,
   });

   generateToken(res, user._id);
   res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
   });
});


export const loginUser = TryCatch(async (req, res) => {
   const { email, password } = req.body

   const user = await User.findOne({ email })

   if (user)
      return res.status(400).json({ message: "User already exists" });

   const comparePassward = await bcrypt.hash(password, user.password);

   if (!comparePassward)
      return res.status(400).json({ message: "wrong passward" });



   generateToken(res, user._id);
   res.status(201).json({

      message: "User logged in successfully",
      user,
   });
});

export const myProfile = TryCatch(async (req, res) => {
   const user = await User.findById(req.user._id);
   res.json(user);
});

export const logoutUser = TryCatch(async (req, res) => {
   res.cookie("token", "", { maxAge: 0 });
   res.json({
      message: "User logged out successfully",
   });
});