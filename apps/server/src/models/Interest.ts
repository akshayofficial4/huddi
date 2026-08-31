import mongoose from "mongoose";
import { lowercase, number } from "zod";
import { required } from "zod/mini";

const interestSchema = new mongoose.Schema({
    code: {
        type: Number,
        required: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
});
export const Interest = mongoose.model("Interest", interestSchema);