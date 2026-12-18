import mongoose, { Schema } from "mongoose";

const FeePaymentModel = new Schema({
    student: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },

    amount: {
        type: Number,
        required: true,
        min: 1
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    paymentDate: {
        type: Date,
        default: Date.now
    },

    paymentMode: {
        type: String,
        enum: ["cash", "online"],
        required: true
    },

    utrNumber: {
        type: String,
        default: null,
        unique: true,
    },

    receiptNumber: {
        type: String,
        required: true,
        unique: true,
    },

    receiptUrl: {
        type: String,
        default: null
    }

}, { timestamps: true });

export const FeePayment = mongoose.model("FeePayment", FeePaymentModel);
