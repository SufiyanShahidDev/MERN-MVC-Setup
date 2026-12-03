import User from "../models/user.js";
import jwt from "jsonwebtoken";


const getAllUsers = async (req, res) => {
  try {
    const limit = req.query.limit || 10;
    const page = req.query.page - 1;
    const sort = req.query.sort || 1;

    const allUsers = await User.find()
      .limit(limit)
      .skip(page * limit)
      .sort(sort);

    return res.status(200).json({
      status: "true",
      message: "all users fetched successfully",
      data: allUsers,
    });

  } catch (error) {

    return res.status(400).json({
      status: "false",
      message: error.message,
    });

  }
};

const updateUser = async (req, res) => {
  try {
    const token = req.headers.authorization && req.headers.authorization.split(" ")[1];

    if (!token) {
      return res.status(400).json({
        status: "false",
        message: "Token not found",
      });
    }

    var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    const updateUser = await User.findByIdAndUpdate(decoded.id, req.body)

    res.status(200).json({
        status: "true",
        message: "User updated Successfully",
    })

  } catch (error) {
    res.status(400).json({
      status: "false",
      message: error.message,
    });
  }
};

export { getAllUsers, updateUser };
