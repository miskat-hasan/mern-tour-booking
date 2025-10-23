import { model, Schema } from "mongoose";
import { IUser, UserRole } from "./auth.interface";

const authSchema = new Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.USER }
}, {
    timestamps: true,
    toJSON: {
        transform(_doc, ret){
            delete ret.password;
            return ret;
        }
    }
})

export const UserModel = model<IUser>('User', authSchema);