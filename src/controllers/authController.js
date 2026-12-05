import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { sendEmailOTP } from "../services/email.js";
import { v4 as uuidv4 } from 'uuid';


const signupController = async (req, res) => {
  try {
    const body = req.body;
    console.log("request body: ", body);

    if (!body.email || !body.password) {
      errRes(400, false, "all fields are required", res);
    }

    bcrypt.genSalt(12, (err, salt) => {
      bcrypt.hash(req.body.password, salt, async function (err, hash) {
        // Store hash in your password DB

        const user = new User(body);
        user.password = hash;
        await user.save();

const otp = uuidv4().slice(0,6)

        sendEmailOTP(req.body.email, otp)

        res.status(200).json({
          status: "true",
          message: "User signup successfully",
        });
      });
    });
  } catch (error) {
    return res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: "false",
        message: "all fields are required",
      });
    }
    const user = await User.findOne({ email: email });

    bcrypt.compare(password, user.password, (err, result) => {
    if (result) {
      // console.log("login is running");

      const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: 60 * 60 },
    );

    return res.status(200).json({
      status: "true",
      message: "Login successfully",
      token: token,
    });
      
    }else{
      if (user.password !== password || user.email !== email) {
      res.status(400).json({
        status: "false",
        message: "Invalid Credentials",
      });
    }
    }
});

    
  } catch (error) {
    console.log(error.message);
    return res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

export { signupController, loginController };
