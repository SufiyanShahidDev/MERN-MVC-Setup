import User from "../models/user.js";
import jwt from "jsonwebtoken";

const signupController = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    return res.status(200).json({
      status: "true",
      message: "user signup successfully!",
    });
  } catch (error) {
    console.log(error.message);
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

    // if (!user) {
    //   res.status(404).json({
    //     status: "false",
    //     message: "User Not Found",
    //   });
    // }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email
      },
      process.env.JWT_SECRET_KEY,
    //   { expiresIn: "1h" },
    );

    if (user.email !== email) {
      res.status(400).json({
        status: "false",
        message: "Invalid Credentials",
      });
    }

    if (user.password !== password) {
      res.status(400).json({
        status: "false",
        message: "Invalid Credentials",
      });
    }

    return res.status(200).json({
      status: "true",
      message: "Login successfully",
      token: token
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
