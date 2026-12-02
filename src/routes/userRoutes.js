import express from 'express';
import { getAllUsers , updateUser} from '../controllers/userController.js';



const userRoute = express.Router()


userRoute.get("/", getAllUsers)
userRoute.put("/", updateUser)
// userRoute.delete("/:id", deleteUser)


export default userRoute