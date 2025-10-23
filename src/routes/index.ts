import { Router } from "express";
import { AuthRoutes } from "../modules/auth/auth.route";
import { DestinationRoutes } from "../modules/destination/destination.route";
import { ActivityRoutes } from "../modules/activity/activity.route";
import { TourRoutes } from "../modules/tour/tour.route";

const router = Router()

const moduleRoutes = [
    {
        path: '/auth',
        route: AuthRoutes
    },
    {
        path: '/activities',
        route: ActivityRoutes
    },
    {
        path: '/destinations',
        route: DestinationRoutes
    },
    {
        path: '/tours',
        route: TourRoutes
    }
]

moduleRoutes.forEach(({ path, route }) => router.use(path, route))

export default router;