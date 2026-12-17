'use client'

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const StudentContext = createContext(null);

export function useStudent() {
    return useContext(StudentContext)
}


export default function StudentProvider({ children }) {
    const [studentData, setStudentData] = useState(null);
    const [loading, setLoading] = useState(true);

    async function fetchStudentData() {
        setLoading(true)
        try {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/dashboard`, { withCredentials: true });
            const result = await res.data

            const { success, data, message } = result

            if (success) {
                console.log(message);
                console.log(data);
                setStudentData(data)
            }
        } catch (error) {
            console.log('Error occure while fetch student data', error);
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchStudentData()
    }, [])
    return (
        <StudentContext.Provider value={{ studentData, loading, refreshStudentData: fetchStudentData }}>
            {children}
        </StudentContext.Provider>
    )
}
