import { model, Schema } from "mongoose";
import { IActivity } from "./activity.interface";

const activitySchema = new Schema<IActivity>({
    name: {type: String, required: true, unique: true},
    description: {type: String, required: true},
    image: {type: String, require: true}
}, {
    timestamps: true
})

export const ActivityModel = model<IActivity>('Activity', activitySchema)