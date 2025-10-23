import { Request, Response } from 'express'
import { ActivityInput, activityValidation } from './activity.validation'
import { ActivityService } from './activity.service'
import { HttpStatus } from 'http-status-ts'

//create Activity
const createActivity = async (req: Request, res: Response) => {
    const validateRequest = await activityValidation.create.parseAsync(req.body)

    const activity = await ActivityService.createActivity(validateRequest)

    return res.status(HttpStatus.OK).json({
        success: true,
        message: "Activity create successfully.",
        activity
    })
}

// get all activity
const getAllActivities = async (req: Request, res: Response) => {
    const activities = await ActivityService.getAllActivities()

    return res.status(HttpStatus.OK).json({
        success: true,
        message: "Activities fetched successfully.",
        activities
    })
}

// update activity
const updateActivity = async (req: Request, res: Response) => {
    const validateRequest = await activityValidation.update.parseAsync(req.body)

    const activity = await ActivityService.updateActivity(req.params.id as string, validateRequest as ActivityInput)

    return res.status(HttpStatus.OK).json({
        success: true,
        message: "Activity updated successfully.",
        activity
    })
}

// delete activity
const deleteActivity = async (req: Request, res: Response) => {
    await ActivityService.deleteActivity(req.params.id as string)

    return res.status(HttpStatus.OK).json({
        success: true,
        message: 'Activity deleted successfully.'
    })
}

export const ActivityController = {
    createActivity,
    getAllActivities,
    updateActivity,
    deleteActivity
}