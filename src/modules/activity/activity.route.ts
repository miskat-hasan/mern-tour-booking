import { Router } from "express";
import { ActivityController } from "./activity.controller";
import { auth } from "../../middleware/auth";
import { UserRole } from "../auth/auth.interface";

const router = Router();

router.use(auth(UserRole.ADMIN))

router.
    route("/")
    .post(ActivityController.createActivity)
    .get(ActivityController.getAllActivities)

router.
    route("/:id")
    .patch(ActivityController.updateActivity)
    .delete(ActivityController.deleteActivity)

export const ActivityRoutes = router;