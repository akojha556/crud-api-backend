import mongoose from "mongoose";
import User from "../model/user.model.js";

// Create user
export const createUser = async (req, res) => {
     try {
          const userData = req.body;
          const { email } = userData;
          const existingEmail = await User.findOne({ email: email });

          console.log(existingEmail);

          if (existingEmail) {
               return res.status(404).json({ message: "User is already available" });
          }

          const newUser = await User.create(userData);
          res.status(201).json({ message: "User created successfully" }, newUser);

     } catch (error) {
          res.status(500).json("Internal server error");
     }
};

// Read users data
export const fetch = async (req, res) => {
     try {
          const users = await User.find();

          if (users.length === 0) {
               return res.status(404).status({ message: "No user found" });
          }

          res.status(200).json(users);

     } catch (error) {
          res.status(500).json("Internal server error");
     }
};

//Update user data
export const updateUser = async (req, res) => {
     try {
          const userId = req.params.id;

          if (!mongoose.Types.ObjectId.isValid(userId)) {
               return res.status(409).json({ message: "This user ID is invalid" });
          }

          const userData = await User.findById(userId);

          if (!userData) {
               return res.status(404).json({ message: "User not foud" });
          }

          const updateUserData = await User.findByIdAndUpdate(userId, req.body, { new: true });
          res.status(201).json({ message: "User is updated here check new user data" }, updateUserData)

     } catch (error) {
          res.status(500).json("Internal server error");
     }
};

//Delete user data
export const deleteUser = async (req, res) => {
     try {
          const userId = req.params.id;

          if (!mongoose.Types.ObjectId.isValid(userId)) {
               return res.status(409).json({ message: "This User ID is invalid!" });
          }

          const userData = await User.findById(userId);

          if (!userData) {
               return res.status(404).json({ message: "User not found try another." });
          }

          await User.findByIdAndDelete(userId);
          res.status(200).json({ message: "User removed successfully" });

     } catch (error) {
          res.status(500).json("Internal server error");
     }
}