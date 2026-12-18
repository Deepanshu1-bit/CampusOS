import mongoose, { Schema } from "mongoose";


const StudentFeesModel = new Schema({
    student: {
        type: Schema.Types.ObjectId,
        ref: 'Student',
        required: true,
        unique: true
    },
    totalAmount: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    paidAmount: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    },
    pendingAmount: {
        type: Number,
        required: true,
        default: 0,
        min: 0
    }
}, { timestamps: true })

export const StudentFees = mongoose.model('StudentFees', StudentFeesModel)