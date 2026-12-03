import bcrypt from 'bcrypt'
import { asyncHandler } from '../utils/asyncHandler.js'
import { Student } from '../models/StudProfile.model.js'
import { Subject } from '../models/StudSubject.model.js'
import { ApiResponse } from '../utils/ApiResponse.js'
import { ApiError } from '../utils/ApiError.js'
import { StudentAttendance } from '../models/StudAttendance.model.js'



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
        secure: true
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
        secure: true
    }

    return res.status(201)
        .cookie("refreshToken", refreshToken, options)
        .cookie("accessToken", accessToken, options)
        .json(new ApiResponse(201, { user: createdUser }, "Student registered successfully."));
});

const dashboard = asyncHandler(async (req, res) => {
    return res.status(200)
        .json(new ApiResponse(200, req.student, 'Student fetch successfully.'))
})

const studentAttendance = asyncHandler(async (req, res) => {
    const { subjectId, attendance } = req.body

    if (!subjectId || attendance.length === 0) {
        throw new ApiError(400, 'All Fileds are required!')
    }

    const studentAttendance = await StudentAttendance.findOne({
        student: studentId
    });

    if (!studentAttendance) {
        const createAttendance = await StudentAttendance.create({
            student: studentId, subjects: []
        })
    }
    else {

    }
})

// 3. Controller ka logic
// Controller mein hum ye steps follow karenge:
// 1. req.body se subjectId aur attendance lenge.
// 2. Har student ke liye StudentAttendance document find karenge.
// 3. Agar student ka attendance document nahi hai, toh naya create karenge.
// 4. Agar document hai, toh uske subjects array mein selected subject find karenge.
// 5. Subject mil gaya toh totalClasses increment karenge; present hone par presentClasses bhi increment karenge.
// 6. Subject nahi mila toh array mein naya subject entry add karenge.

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


export { loginStudent, registerStudent, dashboard, studentAttendance, studentSubject }