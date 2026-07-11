const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const Profile = require("../models/profile");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    const newProfile = new Profile({
      user: newUser._id,

      bio: "",
      phone: "",
      gender: "",
      dob: null,
      avatar: "",
      location: "",
    });

    await newProfile.save();

    const token = jwt.sign(
      {
        id: newUser._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "30d",
      },
    );

    newUser.password = undefined;

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(201).json({
      message: "Registration successful",
      user: newUser,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: " server error in user creation",
    });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "invalid credentials",
      });
    }

    const ismatch = await bcrypt.compare(password, user.password);

    if (!ismatch) {
      return res.status(401).json({
        message: "invalid credentials",
      });
    }

    let existingProfile = await Profile.findOne({
      user: user._id,
    });

    console.log(existingProfile);

    if (!existingProfile) {
      const profile = new Profile({
        user: user._id,

        bio: "",
        phone: "",
        gender: "",
        dob: null,
        avatar: "",
        location: "",
      });

      await profile.save();
    }

    user.isHost = true;
await user.save();

    const token = jwt.sign(
      {
        id: user._id,
        isHost: user.isHost,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "1d",
      },
    );

    user.password = undefined;


    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      
    });

    res.status(200).json({
      message: "Login successful",
      user,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "login error",
    });
  }
});

module.exports = router;
