import { Types } from "mongoose";

export interface ITour {
    _id: string;
    title: string;
    description: string;
    price: number;
    duration: string;
    destination: Types.ObjectId;
    activities: Types.ObjectId[];
    startDate: Date;
    endDate: Date;
    image: string;
    createdAt: Date;
}