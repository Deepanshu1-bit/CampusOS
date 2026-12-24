import { Router } from "express"
import { dashboard, loginStudent, registerStudent, studentAttendance, studentSubject, postStudFeesData, getStudFeesData, postStudExamData, getStudExamData } from "../controllers/controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"
const router = Router()

router.route('/login').post(loginStudent)
router.route('/register').post(registerStudent)

//Protected Routes
router.route('/dashboard').get(verifyJWT, dashboard)
router.route('/attendance').post(verifyJWT, studentAttendance)
router.route('/studentSubject').post(verifyJWT, studentSubject)
router.route('/postStudFeesData').post(verifyJWT, postStudFeesData)
router.route('/getStudFeesData').get(verifyJWT, getStudFeesData)
router.route('/postStudExamData').post(verifyJWT, postStudExamData)
router.route('/getStudExamData').get(verifyJWT, getStudExamData)

export default router