import bcrypt from 'bcrypt'
import { asyncHandler } from '../utils/asyncHandler.js'
import { Student } from '../models/StudProfile.model.js'
import { Subject } from '../models/StudSubject.model.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import { ApiError } from '../utils/ApiError.js'
import { StudentAttendance } from '../models/StudAttendance.model.js'
import { StudentFees } from '../models/StudFees.model.js'
import { FeePayment } from '../models/StudPaymentHistory.model.js'
import { randomBytes } from 'crypto'
import { Examination } from '../models/StudExamination.model.js'



const generateAccessAndRefreshToken = async (studentId) => {
    try {
        const student = await Student.findById(studentId)
        const accessToken = await student.generateAccessToken()
        const refreshToken = await student.generateRefreshToken()

        student.refreshToken = refreshToken

        await student.save({ validateBeforeSave: false })
        return { accessToken, refreshToken }

    } catch (error) {
        console.log("Actual Token Error:", error);

        throw new ApiError(500, 'Something went wrong while generating refresh and access token!!')
    }
}

const loginStudent = asyncHandler(async (req, res) => {
    const { studentID, password } = req.body;

    if (!studentID || !password) {
        throw new ApiError(400, 'All Fields are required.')
    }

    const ExistedUser = await Student.findOne({
        "academicDetails.studentID": studentID
    });
    if (!ExistedUser) {
        throw new ApiError(400, "User doesn't exist.")
    }

    const isPassMatch = await ExistedUser.isPasswordCorrect(password)
    if (!isPassMatch) {
        throw new ApiError(400, "Incorrect Password")
    }

    const { refreshToken, accessToken } = await generateAccessAndRefreshToken(ExistedUser._id)

    const loginUser = await Student.findById(ExistedUser._id).select('-password -refreshToken')

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    }

    return res.status(200)
        .cookie('refreshToken', refreshToken, options)
        .cookie('accessToken', accessToken, options)
        .json(new ApiResponse(200, { user: loginUser }, 'User loggin successfully!'))
})

const registerStudent = asyncHandler(async (req, res) => {

    const { personalDetails, academicDetails, contactInformation, password } = req.body;

    const studentID = academicDetails?.studentID;

    if (!studentID || !password) {
        throw new ApiError(400, "Student ID and password are required.");
    }

    const existingUser = await Student.findOne({
        "academicDetails.studentID": studentID
    });

    if (existingUser) {
        throw new ApiError(409, "Student already exists. Please login.");
    }

    const user = await Student.create({
        personalDetails,
        academicDetails,
        contactInformation,
        password
    });


    const { refreshToken, accessToken } = await generateAccessAndRefreshToken(user._id)

    const createdUser = user.toObject()
    delete createdUser.password
    delete createdUser.refreshToken

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    }

    return res.status(201)
        .cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .json(new ApiResponse(201, { user: createdUser }, "Student registered successfully."));
});

const dashboard = asyncHandler(async (req, res) => {

    const student = req.student;

    const attendanceData = await StudentAttendance.findOne({
        student: student._id
    }).populate('subjects.subject');

    let totalClasses = 0;
    let presentClasses = 0;

    for (const item of attendanceData.subjects) {
        totalClasses += item.totalClasses;
        presentClasses += item.presentClasses;
    }

    const attendancePercentage = totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0

    return res.status(200)
        .json(new ApiResponse(200, { student, attendanceData, attendancePercentage }, 'Dashboard data fetched successfully.'))
})

const studentAttendance = asyncHandler(async (req, res) => {
    const { subjectId, attendance } = req.body;

    if (!subjectId || !Array.isArray(attendance) || attendance.length === 0) {
        throw new ApiError(400, "All fields are required!");
    }

    const subjectExists = await Subject.findById(subjectId);

    if (!subjectExists) {
        throw new ApiError(400, 'Subject not found.');
    }
    for (const record of attendance) {
        const { studentId, status } = record;

        if (!studentId || !['present', 'absent'].includes(status)) {
            throw new ApiError(400, 'All fields are required in attendace field.');
        }

        const studentExists = await StudentAttendance.findOne({ student: studentId });

        if (!studentExists) {
            await StudentAttendance.create({
                student: studentId,
                subjects: [{
                    subject: subjectId,
                    totalClasses: 1,
                    presentClasses: status === 'present' ? 1 : 0
                }]
            })
        }
        else {
            const subjectRecord = studentExists.subjects.find((item) =>
                item.subject.toString() === subjectId
            );

            if (subjectRecord) {
                subjectRecord.totalClasses += 1;

                subjectRecord.presentClasses += status === 'present' ? 1 : 0
            }
            else {
                studentExists.subjects.push({
                    subject: subjectId,
                    totalClasses: 1,
                    presentClasses: status === 'present' ? 1 : 0
                })
            }
            await studentExists.save()
        }
    }
    return res.status(200).json(
        new ApiResponse(200, {}, "Attendance marked successfully.")
    );
})

const studentSubject = asyncHandler(async (req, res) => {

    const subjects = req.body;

    if (!Array.isArray(subjects) || subjects.length === 0) {
        throw new ApiError(400, "Subjects are required.");
    }

    for (const { subjectName, subjectCode, semester, course } of subjects) {
        if (!subjectName || !subjectCode || !semester || !course) {
            throw new ApiError(400, "All fields are required.");
        }
    }

    const savedSubjects = await Subject.insertMany(subjects);

    return res.status(201).json(
        new ApiResponse(201, { savedSubjects }, "Subjects created successfully.")
    );
});

const postStudFeesData = asyncHandler(async (req, res) => {
    const { studentId, totalAmount, paidAmount, description, paymentMode, utrNumber, } = req.body

    if (!studentId || totalAmount == null || paidAmount == null || totalAmount <= 0 || paidAmount < 0 || paidAmount > totalAmount) {
        throw new ApiError(400, 'Invalid fees data.')
    }

    const ExistedStud = await Student.findById(studentId)

    if (!ExistedStud) {
        throw new ApiError(400, 'Student doesnot exist.')
    }

    const existingStudFees = await StudentFees.findOne({
        student: studentId
    });

    if (!existingStudFees) {
        const pendingAmount = totalAmount - paidAmount;
        await StudentFees.create({
            student: studentId,
            totalAmount,
            paidAmount,
            pendingAmount
        })
    }
    else {
        if (existingStudFees.paidAmount + paidAmount > existingStudFees.totalAmount) {
            throw new ApiError(400, "Payment exceeds pending fees.");
        }
        if (existingStudFees.totalAmount != totalAmount) {
            throw new ApiError(400, 'Mismatch of total amount.')
        }
        existingStudFees.paidAmount += paidAmount,
            existingStudFees.pendingAmount = existingStudFees.totalAmount - existingStudFees.paidAmount
        await existingStudFees.save()
    }

    //payment history
    // Generate receipt number
    const receiptNumber = generateReceiptNumber(() => {
        const year = new Date().getFullYear();
        const randomNum = randomBytes(4).toString('hex').toUpperCase()

        return `CAMPUS-${year}-${randomNum}`
    })

    // Generate PDF and upload to Cloudinary
    // const generateReceipt = await generatePaymentReceipt();
    // const receiptUrl = await uploadReceiptToCloudinary();

    await FeePayment.create({
        student: studentId,
        paidAmount,
        description,
        paymentMode,
        utrNumber,
        receiptNumber,
        // receiptUrl
    })


    return res.status(201)
        .json(new ApiResponse(201, {}, 'Student Fees data store successfully.'))
})

const getStudFeesData = asyncHandler(async (req, res) => {
    const student = req.student

    const studFeesData = await StudentFees.findOne({ student: student._id })
    const StudPaymentHistory = await FeePayment.find({ student: student._id })
    if (!studFeesData) {
        throw new ApiError(401, "Student fees data not found!")
    }

    return res.status(200)
        .json(new ApiResponse(200, { studFeesData, StudPaymentHistory }, 'Student fees data fetch successfully.'))
})

const postStudExamData = asyncHandler(async (req, res) => {
    const { studentId, subjects, semester } = req.body

    if (!studentId || !Array.isArray(subjects) || subjects.length === 0 || semester == null) {
        throw new ApiError(400, "All fields are required!")
    }
    if (!Number.isInteger(semester) || semester < 1) {
        throw new ApiError(400, "Invalid semester.");
    }

    const studentExists = await Student.findById(studentId);
    if (!studentExists) {
        throw new ApiError(400, 'Student does not exist.')
    }

    const examinationExists = await Examination.findOne({ student: studentExists._id, semester })

    for (const item of subjects) {
        const { subject, marksObtained, totalMarks } = item
        if (
            !subject ||
            !Number.isFinite(marksObtained) ||
            !Number.isFinite(totalMarks) ||
            marksObtained < 0 ||
            totalMarks <= 0 ||
            marksObtained > totalMarks
        ) {
            throw new ApiError(400, "Invalid examination marks.");
        }

        const subjectExists = await Subject.findOne({ subjectName: subject })
        if (!subjectExists) {
            throw new ApiError(404, `Subject ${subject} does not exist.`);
        }

        if (studentExists.academicDetails.course !== subjectExists.course) {
            throw new ApiError(400, "Subject does not belong to student's course.");
        }

        if (subjectExists.semester !== semester) {
            throw new ApiError(400, "Subject does not belong to this semester.");
        }
        if (!examinationExists) {
            examinationExists = await Examination.create({
                student: studentExists._id,
                semester,
                subjects: [{
                    subject: subjectExists._id,
                    marksObtained,
                    totalMarks
                }],
            })
        }
        else {
            const subjectAlreadyExists = examinationExists.subjects.some(
                (item) => item.subject.toString() === subjectExists._id.toString()
            );

            if (subjectAlreadyExists) {
                throw new ApiError(409, "Marks for this subject already exist.");
            }
            examinationExists.subjects.push({
                subject: subjectExists._id,
                marksObtained,
                totalMarks
            })
            await examinationExists.save()
        }
    }
    return res.status(201)
        .json(new ApiResponse(201, {}, 'Exam data stored successfully.'))
})

const getStudExamData = asyncHandler(async (req, res) => {
    const student = req.student

    const examData = await Examination.findOne({student:student._id}).populate("subjects.subject");
    if (!examData) {
        throw new ApiError(404, "Exam data not found")
    }

    return res.status(200)
        .json(new ApiResponse(200, { examData }, "Exam Data send successfully!"))
})
export { loginStudent, registerStudent, dashboard, studentAttendance, studentSubject, postStudFeesData, getStudFeesData, postStudExamData, getStudExamData }