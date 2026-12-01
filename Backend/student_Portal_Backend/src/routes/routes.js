import { Router } from "express"
import { dashboard, loginStudent, registerStudent, studentAttendance, studentSubject } from "../controllers/controllers.js"
import { verifyJWT } from "../middlewares/auth.middleware.js"
const router = Router()

router.route('/login').post(loginStudent)
router.route('/register').post(registerStudent)

//Protected Routes
router.route('/dashboard').get(verifyJWT, dashboard)
router.route('/attendance').post(verifyJWT, studentAttendance)
router.route('/studentSubject').post(verifyJWT, studentSubject)

export default router