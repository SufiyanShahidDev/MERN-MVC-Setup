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
      message: "all users retrieved successfully!",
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

    console.log(token);
    if (!token) {
      return res.status(400).json({
        status: "false",
        message: "Token not found",
      });
    }

    var decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // if (!decoded) {
    //   return res.status(400).json({
    //     status: "false",
    //     message: "User not found",
    //   });
    // }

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

// const updateUserController = async (req, res) => {
//   // throw "id nhi haiii"
//   try {
//     const { about } = req.body;
//     const { id } = req.params;
//     const user = await User.findById({ _id: id });

//     user.about = about;

//     // save user
//     await user.save();
//     console.log("user update hogiya...");

//     return res.status(200).json({
//       status: "true",
//       message: "updated user successfully",
//       user: user,
//     });
//   } catch (error) {
//     throw error.message;
//   }
// };

// const deleteUser = async (req, res) => {
//   throw "custom generated error";
//   const { id } = req.params;

//   try {
//     const findUser = await User.findByIdAndDelete(id);

//     return res.status(200).json({
//       status: "true",
//       message: "user deleted successfully",
//     });
//   } catch (error) {
//     res.status(400).json({
//       status: "false",
//       message: error.message,
//     });
//   }
// };

export { getAllUsers, updateUser };
