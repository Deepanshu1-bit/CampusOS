import mongoose, { Schema } from "mongoose";

const ExaminationSchema = new Schema({
    student: {
        type: Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    },

    semester: {
        type: Number,
        required: true,
        min: 1
    },

    subjects: [
        {
            _id: false,

            subject: {
                type: Schema.Types.ObjectId,
                ref: "Subject",
                required: true
            },

            marksObtained: {
                type: Number,
                required: true,
                min: 0
            },

            totalMarks: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ]

}, { timestamps: true });

ExaminationSchema.index(
    { student: 1, semester: 1 },
    { unique: true }
);

export const Examination = mongoose.model(
    "Examination",
    ExaminationSchema
);