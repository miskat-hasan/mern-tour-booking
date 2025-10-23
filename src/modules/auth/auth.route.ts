import { Router } from "express";
import { AuthController } from "./auth.controller";

const router = Router()

router.post('/register', AuthController.createUser)
router.post('/login', AuthController.loginUser)
router.post('/logout', AuthController.logoutUser)
router.patch('/users/:id', AuthController.updateUser)

export const AuthRoutes = router;