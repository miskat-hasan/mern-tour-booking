import { Request, Response } from 'express'
import { AuthService } from './auth.service'
import { HttpStatus } from 'http-status-ts'
import { UserInput, userValidation } from './auth.validation'
import { IUser } from './auth.interface'

// register user / create new user
const createUser = async (req: Request, res: Response) => {
    //check zod validation
    const validateRequest = await userValidation.create.parseAsync(req.body)

    const result = await AuthService.createUser(validateRequest);

    res.cookie('token', result.token)

    return res.status(HttpStatus.OK).json({
        success: true,
        message: 'User created successfully.',
        user: result.newUser
    })
}

// Login User
const loginUser = async (req: Request, res: Response) => {
    const result = await AuthService.loginUser(req.body)

    res.cookie("token", result.token)

    res.status(HttpStatus.OK).json({
        success: true,
        message: "User logged in successfully.",
        user: result.user
    })
}

// Logout User
const logoutUser = async (req: Request, res: Response) => {

    res.clearCookie("token");

    res.status(HttpStatus.OK).json({
        success: true,
        message: "User logged out successfully."
    });
}

// update user data
const updateUser = async (req: Request, res: Response) => {
    const userId = req.params.id;
    const validateRequestedData = await userValidation.update.parseAsync(req.body);

    if (Object.keys(validateRequestedData).length === 0) {
        return res.status(HttpStatus.BAD_REQUEST).json({
            success: false,
            message: "No data provided to update."
        })
    }

    const user = await AuthService.updateUser(userId as string, validateRequestedData as Partial<UserInput>);

    return res.status(HttpStatus.OK).json({
        success: true,
        message: "User data updated successfully.",
        user
    })
}

export const AuthController = {
    createUser,
    loginUser,
    logoutUser,
    updateUser,
}