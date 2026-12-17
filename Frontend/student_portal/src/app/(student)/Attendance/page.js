
'use client'

import { useStudent } from "@/Context/StudentContext";
import { useState } from "react";

export default function AttendancePage() {

    const { studentData, loading } = useStudent()
    const Overall_Attendance = {
        percentage: Math.floor(studentData?.attendancePercentage * 10) / 10,
        status: studentData?.attendancePercentage >= 75 ? "Good Standing" : "Bad Standing",
        message: studentData?.attendancePercentage >= 75 ? "You are meeting the required attendance criteria." : "You are not meeting the required attendance criteria.",
    };
    const subjects = studentData?.attendanceData?.subjects || []
    const totalClasses = subjects.reduce(
        (total, subject) => total + subject.totalClasses,
        0
    );
    const attendedClasses = subjects.reduce(
        (total, subject) => total + subject.presentClasses,
        0
    );

    const Attendance_Status = [
        { title: "Classes Attended", mobileTitle: "Attended", value: attendedClasses, color: "text-[#111c16] dark:text-[#f3f5f1]" },
        { title: "Total Classes", mobileTitle: "Total", value: totalClasses, color: "text-[#111c16] dark:text-[#f3f5f1]" },
        { title: "Classes Missed", mobileTitle: "Missed", value: totalClasses - attendedClasses, color: "text-[#b9382b] dark:text-[#ff8b80]" },
    ];

    const Subject_Attendance = [
        {
            subject: studentData?.attendanceData.subjects[0].subject.subjectName,
            attended: studentData?.attendanceData.subjects[0].presentClasses,
            total: studentData?.attendanceData.subjects[0].totalClasses,
            percentage: (studentData?.attendanceData.subjects[0].totalClasses > 0
                ? (studentData?.attendanceData.subjects[0].presentClasses / studentData?.attendanceData.subjects[0].totalClasses) * 100
                : 0).toFixed(1),
            status: (studentData?.attendanceData.subjects[0].presentClasses / studentData?.attendanceData.subjects[0].totalClasses) * 100 >= 75 ? 'Good' : 'Risk'
        },
        {
            subject: studentData?.attendanceData.subjects[1].subject.subjectName,
            attended: studentData?.attendanceData.subjects[1].presentClasses,
            total: studentData?.attendanceData.subjects[1].totalClasses,
            percentage: (studentData?.attendanceData.subjects[1].totalClasses > 0
                ? (studentData?.attendanceData.subjects[1].presentClasses / studentData?.attendanceData.subjects[1].totalClasses) * 100
                : 0).toFixed(1),
            status: (studentData?.attendanceData.subjects[1].presentClasses / studentData?.attendanceData.subjects[1].totalClasses) * 100 >= 75 ? 'Good' : 'Risk'
        },
        {
            subject: studentData?.attendanceData.subjects[2].subject.subjectName,
            attended: studentData?.attendanceData.subjects[2].presentClasses,
            total: studentData?.attendanceData.subjects[2].totalClasses,
            percentage: (studentData?.attendanceData.subjects[2].totalClasses > 0
                ? (studentData?.attendanceData.subjects[2].presentClasses / studentData?.attendanceData.subjects[2].totalClasses) * 100
                : 0).toFixed(1),
            status: (studentData?.attendanceData.subjects[2].presentClasses / studentData?.attendanceData.subjects[2].totalClasses) * 100 >= 75 ? 'Good' : 'Risk'
        },
        {
            subject: studentData?.attendanceData.subjects[3].subject.subjectName,
            attended: studentData?.attendanceData.subjects[3].presentClasses,
            total: studentData?.attendanceData.subjects[3].totalClasses,
            percentage: (studentData?.attendanceData.subjects[3].totalClasses > 0
                ? (studentData?.attendanceData.subjects[3].presentClasses / studentData?.attendanceData.subjects[3].totalClasses) * 100
                : 0).toFixed(1),
            status: (studentData?.attendanceData.subjects[3].presentClasses / studentData?.attendanceData.subjects[3].totalClasses) * 100 >= 75 ? 'Good' : 'Risk'
        },
        {
            subject: studentData?.attendanceData.subjects[4].subject.subjectName,
            attended: studentData?.attendanceData.subjects[4].presentClasses,
            total: studentData?.attendanceData.subjects[4].totalClasses,
            percentage: (studentData?.attendanceData.subjects[4].totalClasses > 0
                ? (studentData?.attendanceData.subjects[4].presentClasses / studentData?.attendanceData.subjects[4].totalClasses) * 100
                : 0).toFixed(1),
            status: (studentData?.attendanceData.subjects[4].presentClasses / studentData?.attendanceData.subjects[4].totalClasses) * 100 >= 75 ? 'Good' : 'Risk'
        },
    ];

    const Table_Headings = ["Subject", "Attended", "Total", "Percentage", "Status"];

    return (
        <div>{loading ? (<p className="flex min-h-screen items-center justify-center text-[#849088] dark:text-[#aab8ae]">Loading...</p>) : (
            <div className="min-h-screen bg-[#f3f5f1] dark:bg-[#111c16] flex flex-col gap-5 px-4 pt-7 pb-20 sm:px-6 lg:px-8 lg:py-7">
                {/* Heading */}
                <section className="flex items-start justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-[#111c16] dark:text-[#f3f5f1] sm:text-2xl">
                            Attendance
                        </h1>

                        <p className="mt-1 text-sm text-[#849088] dark:text-[#aab8ae]">
                            Track your class attendance
                        </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-6 rounded-lg border border-[#edf0e9] dark:border-[#34443a] bg-white dark:bg-[#1c2921] px-4 py-3 text-xs font-semibold text-[#2c4a8a] dark:text-[#a9bfe9] shadow-sm sm:gap-8">
                        <select defaultValue="Semester 5" className="bg-transparent text-[#2c4a8a] dark:text-[#d1dcf5] outline-none">
                            <option>Semester 1</option>
                            <option>Semester 2</option>
                            <option>Semester 3</option>
                            <option>Semester 4</option>
                            <option>Semester 5</option>
                            <option>Semester 6</option>
                        </select>
                    </div>
                </section>

                {/* Overall + Stats */}
                <section className="flex flex-col gap-3 lg:flex-row">

                    {/* Overall Attendance */}
                    <div className="min-w-0 rounded-xl border border-[#edf0e9] dark:border-[#34443a] bg-white dark:bg-[#1c2921] p-4 shadow-lg sm:p-5 lg:flex-1">
                        <p className="text-[11px] text-[#77847d] dark:text-[#aab8ae] sm:text-xs">
                            Overall Attendance
                        </p>

                        <h2 className={Overall_Attendance.percentage >= 75 ? "mt-3 text-5xl font-bold leading-none text-[#111c16] dark:text-[#f3f5f1] sm:text-6xl" : "mt-3 text-5xl font-bold leading-none text-[#b9382b] dark:text-[#ff8b80] sm:text-6xl"}>
                            {Overall_Attendance.percentage}%
                        </h2>

                        <div className={Overall_Attendance.percentage >= 75 ? "mt-5 flex w-fit items-center gap-1.5 shadow-xl rounded-full bg-[#d9eee3] dark:bg-[#344b3b] px-2.5 py-1 text-[10px] font-semibold text-[#347653] dark:text-[#b8e0c3]"
                            : "mt-5 flex w-fit items-center gap-1.5 shadow-xl rounded-full bg-[#fee2e2] dark:bg-[#4b2929] px-2.5 py-1 text-[10px] font-semibold text-red-700  dark:text-[#ffb4a8]"}>
                            <p className={Overall_Attendance.percentage >= 75 ? "size-1.5 rounded-full bg-[#37815d] dark:bg-[#80c99a]" : "size-1.5 rounded-full bg-[#dc2626] dark:bg-[#ff8178]"} />
                            {Overall_Attendance.status}
                        </div>

                        <p className="mt-3 text-[11px] text-[#77847d] dark:text-[#aab8ae] sm:text-xs">
                            {Overall_Attendance.message}
                        </p>
                    </div>

                    {/* Small Stat Cards */}
                    <div className="grid grid-cols-3 gap-3 lg:flex">
                        {Attendance_Status.map((item) => {
                            return (
                                <div
                                    key={item.title}
                                    className="flex flex-col gap-2 rounded-xl border border-[#edf0e9] dark:border-[#34443a] bg-white dark:bg-[#1c2921] p-3 shadow-lg sm:min-h-30 sm:justify-between sm:gap-0 sm:p-5 lg:min-h-0 lg:w-35"
                                >
                                    <p className="text-[11px] leading-4 text-[#77847d] dark:text-[#aab8ae] sm:text-xs">
                                        <span className="sm:hidden">{item.mobileTitle}</span>
                                        <span className="hidden sm:inline">{item.title}</span>
                                    </p>

                                    <h3 className={`text-xl font-bold leading-none sm:text-2xl ${item.color}`}>
                                        {item.value}
                                    </h3>
                                </div>
                            )
                        })}
                    </div>
                </section>

                {/* Subject-wise Attendance */}
                <section className="min-w-0 rounded-xl border border-[#edf0e9] dark:border-[#34443a] bg-white dark:bg-[#1c2921] p-4 shadow-xl sm:p-5">
                    <h2 className="text-base font-semibold text-[#17231b] dark:text-[#f3f5f1] sm:text-sm">
                        Subject-wise<span className="hidden sm:inline"> Attendance</span>
                    </h2>

                    <div className="mt-2 overflow-x-auto sm:mt-4">
                        <div>

                            {/* Table Head - desktop only */}
                            <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_1fr] items-center rounded-lg bg-[#f3f5f1] dark:bg-[#26352d] px-3 py-3 sm:grid sm:px-4">
                                {Table_Headings.map((heading) => {
                                    return (
                                        <p key={heading} className="text-[11px] font-semibold text-[#77847d] dark:text-[#aab8ae] sm:text-xs">
                                            {heading}
                                        </p>
                                    )
                                })}
                            </div>

                            {/* Table Rows */}
                            {Subject_Attendance.map((item, index) => {
                                return (
                                    <div
                                        key={item.subject}
                                        className={`flex items-center justify-between gap-3 py-3 sm:grid sm:grid-cols-[2fr_1fr_1fr_1fr_1fr] sm:px-4 sm:py-4 ${index !== Subject_Attendance.length - 1 ? "border-b border-[#edf0e9] dark:border-[#34443a]" : ""}`}
                                    >
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-[#17231b] dark:text-[#f3f5f1] sm:text-[13px] sm:font-normal">{item.subject}</p>
                                            <p className="mt-1 text-[11px] text-[#849088] dark:text-[#aab8ae] sm:hidden">{item.attended}/{item.total} classes</p>
                                        </div>

                                        <p className="hidden text-xs text-[#17231b] dark:text-[#f3f5f1] sm:block sm:text-[13px]">{item.attended}</p>
                                        <p className="hidden text-xs text-[#17231b] dark:text-[#f3f5f1] sm:block sm:text-[13px]">{item.total}</p>

                                        <div className="flex shrink-0 items-center gap-3 sm:contents">
                                            <p className="w-10 text-right text-sm font-bold text-[#111c16] dark:text-[#f3f5f1] sm:w-auto sm:text-left sm:text-[13px] sm:font-normal sm:text-[#17231b] dark:sm:text-[#f3f5f1]">{`${item.percentage}%`}</p>

                                            <div
                                                className={`border flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${item.status === "Good" ? "bg-[#d9eee3] text-[#347653] dark:bg-[#344b3b] dark:text-[#b8e0c3]" : "bg-[#f7a38f] text-red-700 dark:bg-[#633a34] dark:text-[#ffb4a8]"}`}
                                            >
                                                <p className={`size-1.5 rounded-full ${item.status === "Good" ? "bg-[#37815d] dark:bg-[#80c99a]" : "bg-red-700 dark:bg-[#ff8b80]"}`} />
                                                {item.status}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>
            </div>
        )}
        </div >
    );
}