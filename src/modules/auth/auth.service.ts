import { HttpStatus } from "http-status-ts";
import AppError from "../../helper/AppError";
import { IUser } from "./auth.interface";
import { UserModel } from "./auth.model";
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import env from "../../config/env";
import { UserInput } from "./auth.validation";

// create user/register
const createUser = async (PayLoad: UserInput): Promise<{ newUser: IUser, token: string }> => {

    // check if user already exist
    const isUserExist = await UserModel.findOne({ email: PayLoad.email })
    if (isUserExist) {
        throw new AppError("User already exist.", HttpStatus.CONFLICT)
    }
    //hash password
    const hashedPassword = await bcrypt.hash(PayLoad.password as string, 10)

    const newUser = (await UserModel.create({ ...PayLoad, password: hashedPassword }));

    const token = jwt.sign(
        {
            id: newUser._id,
            role: newUser.role
        },
        env.jwt_secret,
        { expiresIn: "1h" }
    )

    return {
        newUser, token
    }
}

// Login User
const loginUser = async ({ email, password }: { email: string, password: string }): Promise<{ user: IUser, token: string }> => {
    const user = await UserModel.findOne({ email }).select('+password')

    if (!user) {
        throw new AppError("Invalid credentials.", HttpStatus.NOT_FOUND)
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password as string)

    if (!isPasswordMatched) {
        throw new AppError("Invalid credentials.", HttpStatus.NOT_FOUND)
    }

    const token = jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        env.jwt_secret,
        { expiresIn: "1h" }
    )

    return {
        user,
        token
    };
}

// update a user
const updateUser = async (id: string, PayLoad: Partial<UserInput>): Promise<IUser> => {
    const user = await UserModel.findByIdAndUpdate(id, PayLoad, { new: true });

    if (!user) {
        throw new AppError("User not found", HttpStatus.NOT_FOUND)
    }

    return user;
}

export const AuthService = {
    createUser,
    loginUser,
    updateUser,
}