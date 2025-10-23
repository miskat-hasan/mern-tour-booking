import { HttpStatus } from "http-status-ts";
import AppError from "../../helper/AppError";
import { IActivity } from "./activity.interface";
import { ActivityModel } from "./activity.model";
import { ActivityInput } from "./activity.validation";

// create activity
const createActivity = async (PayLoad: ActivityInput): Promise<IActivity> => {
    const isActivityExist = await ActivityModel.findOne({name: PayLoad.name})

    if (isActivityExist) {
        throw new AppError("Activity already exist.", HttpStatus.CONFLICT)
    }

    return await ActivityModel.create(PayLoad);
}

// get all activities
const getAllActivities = async (): Promise<IActivity[]> => {
    return await ActivityModel.find({})
}

// update activity
const updateActivity = async (id: string, PayLoad: Partial<ActivityInput>): Promise<IActivity | null> => {
    const isActivityExist = await ActivityModel.findById(id)
    if (!isActivityExist) {
        throw new AppError('Activity not found', HttpStatus.NOT_FOUND)
    }

    return await ActivityModel.findByIdAndUpdate(id, PayLoad, { new: true });
}

const deleteActivity = async (id: string) => {
    const isActivityExist = await ActivityModel.findById(id)
    if (!isActivityExist) {
        throw new AppError('Activity not found', HttpStatus.NOT_FOUND)
    }

    await ActivityModel.findByIdAndDelete(id)
}

export const ActivityService = {
    createActivity,
    getAllActivities,
    updateActivity,
    deleteActivity
}

