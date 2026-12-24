
'use client'
import { useEffect, useState } from "react"
import { ChevronDown } from 'lucide-react'
import axios from "axios";



export default function Examination() {
    const filterSem = [
        {
            semester: 'Semester 1',
            subjectNum: '7 Subjects'
        },
        {
            semester: 'Semester 2',
            subjectNum: '7 Subjects'
        },
        {
            semester: 'Semester 3',
            subjectNum: '6 Subjects'
        },
        {
            semester: 'Semester 4',
            subjectNum: '6 Subjects'
        },
        {
            semester: 'Semester 5',
            subjectNum: '5 Subjects'
        },
        {
            semester: 'Semester 6',
            subjectNum: '5 Subjects'
        }
    ]

    const result = [
        {
            subjectName: 'Data Structure',
            marks: '85',
            grade: 'A Grade'
        },
        {
            subjectName: 'Database Management',
            marks: '78',
            grade: 'B Grade'
        },
        {
            subjectName: 'Operating Systems',
            marks: '88',
            grade: 'C Grade'
        },
        {
            subjectName: 'Computer Networks',
            marks: '76',
            grade: 'D Grade'
        },
        {
            subjectName: 'Software Engineering',
            marks: '82',
            grade: 'A Grade'
        },
    ]

    const upcomingExamHeading = ['Date', 'Subject', 'Time', 'Venue', 'Status']
    const upcomingExam = [
        {
            Date: '28 Apr 2026',
            Subject: 'Database Management',
            Time: '10:00 AM',
            Venue: 'Block A, Room 101',
            Status: 'Upcoming'
        },
        {
            Date: '2 May 2026',
            Subject: 'Operating Systems',
            Time: '02:00 AM',
            Venue: 'Block B, Room 213',
            Status: 'Upcoming'
        },
        {
            Date: '28 Apr 2026',
            Subject: 'Computer Networks',
            Time: '10:00 AM',
            Venue: 'Block A, Room 105',
            Status: 'Upcoming'
        },
    ]
    const [activeFilter, setActiveFilter] = useState('Semester 1')
    const [examResult, setExamResult] = useState(null)
    const [isOpen, setIsOpen] = useState(false)
    const [loading, setLoading] = useState(false)

    let average = 0

    function findAverage() {
        let totalMarks = 0
        for (let i = 0; i < result.length; i++) {
            totalMarks += Number(result[i].marks)
        }
        average = totalMarks / result.length
    }
    findAverage()

    useEffect(() => {
        const fetchExamData = async () => {
            setLoading(true)
            try {
                const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/getStudExamData`, { withCredentials: true });
                const result = await res.data

                const { success, data, message } = result
                if (success) {
                    console.log(message);
                    console.log(data);
                    setExamResult(data)
                }
            } catch (error) {
                console.log('Error: ', error);
            } finally {
                setLoading(false)
            }
        }
        fetchExamData()
    }, [])
    return (
        <div>{loading ? (<p className="flex min-h-screen items-center justify-center text-[#849088] dark:text-[#aab8ae]">Loading...</p>) : (
            <div className="min-h-screen bg-[#f3f5f1] dark:bg-[#111c16] flex flex-col gap-5 px-4 pt-7 pb-20 sm:px-6 lg:px-8 lg:py-7">
                <section className="flex items-start justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-[#111c16] dark:text-[#f3f5f1]">
                            Examination
                        </h1>

                        <p className="mt-1 text-sm text-[#849088] dark:text-[#aab8ae]">
                            Your exam Schedule and results
                        </p>
                    </div>

                    {/* Filter Dropdown */}
                    <div className="relative shrink-0">
                        <button onClick={() => { setIsOpen(!isOpen) }}
                            className="flex cursor-pointer items-center gap-6 rounded-lg border border-white dark:border-[#34443a] bg-white dark:bg-[#1c2921] px-4 py-3 text-xs font-semibold text-[#17231b] dark:text-[#f3f5f1] shadow-sm sm:min-w-34 sm:justify-between">
                            <span className="text-black dark:text-[#f3f5f1]">{activeFilter}</span>
                            <ChevronDown size={14} className={`text-[#849088] dark:text-[#aab8ae] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </button>

                        {isOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => { setIsOpen(false) }}></div>

                                <div className="absolute right-0 top-full z-20 mt-2 w-35 rounded-lg border border-white dark:border-[#34443a] bg-white dark:bg-[#1c2921] shadow-lg">
                                    {filterSem.map((item, index) => {
                                        return (
                                            <button key={index}
                                                onClick={() => { setActiveFilter(item.semester), setIsOpen(false) }}
                                                className={`block cursor-pointer py-1 w-full px-7 hover:bg-[#f3f5f1] dark:hover:bg-[#26352d] ${item.semester === activeFilter ? "bg-[#f3f5f1] dark:bg-[#26352d] font-semibold text-[#17231b] dark:text-[#f3f5f1]" : "font-medium text-[#77847d] dark:text-[#aab8ae]"}`}>
                                                {item.semester}{console.log(activeFilter)}
                                            </button>
                                        )
                                    })}
                                </div>
                            </>
                        )}
                    </div>
                </section>
                {/* Heading */}
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-5">
                        <div className="flex justify-between">
                            <span>
                                <h2 className="font-bold text-2xl text-[#111c16] dark:text-[#f3f5f1]">Result</h2>
                                <p className="mt-1 text-xs text-[#849088] dark:text-[#aab8ae]">{activeFilter} · {filterSem.find((item) => Object.values(item).includes(activeFilter))?.subjectNum} · Average {average}/100</p>
                            </span>
                        </div>
                        {/* Result Cards */}
                        <div className="grid grid-cols-[1fr_1fr] lg:grid-cols-[1fr_1fr_1fr] xl:grid-cols-[1fr_1fr_1fr_1fr_1fr] gap-5 sm:gap-10">
                            {examResult?.examData.subjects.map((item, index) => {
                                const percentage = (item.marksObtained / item.totalMarks) * 100;

                                const grade =
                                    percentage >= 80 ? "A Grade" :
                                        percentage >= 70 ? "B Grade" :
                                            percentage >= 60 ? "C Grade" :
                                                "D Grade";
                                return (<div key={index} className="bg-white dark:bg-[#1c2921] border border-transparent dark:border-[#34443a] flex flex-col p-5 rounded-xl shadow-xl">
                                    <div className="font-semibold text-xs text-[#5c6a66] dark:text-[#aab8ae] mb-5">
                                        {item?.subject?.subjectName}
                                    </div>
                                    <div className="flex items-end">
                                        <p className="text-4xl font-bold text-[#111c16] dark:text-[#f3f5f1]">
                                            {item.marksObtained}
                                        </p>
                                        <p className="text-[#849088] dark:text-[#aab8ae] text-xs pb-1">/{item.totalMarks}</p>
                                    </div>
                                    <div className={`w-fit py-1 px-2 rounded-xl gap-1 flex justify-center items-center font-semibold text-xs mt-2
                                     ${grade === 'A Grade' ? 'bg-[#cbf2de] text-[#347653]'
                                            : grade === 'B Grade' ? 'bg-[#fff0d5] text-[#a87522]'
                                                : grade === 'C Grade' ? 'bg-blue-300 text-blue-500'
                                                    : 'bg-red-300 text-red-500'
                                        }`}>
                                        <p className="border-3 rounded-full" /> {grade}
                                    </div>
                                </div>)
                            })}
                        </div>
                    </div>
                    <div className="flex flex-col gap-5">
                        <div className="flex justify-between">
                            <span>
                                <h2 className="font-bold text-2xl text-[#111c16] dark:text-[#f3f5f1]">Upcoming Exams</h2>
                                <p className="mt-1 text-xs text-[#849088] dark:text-[#aab8ae]">{upcomingExam.length} Scheduled · Next on {upcomingExam[0].Date}</p>
                            </span>
                        </div>
                        {/* upcoming Exam Heading */}
                        <div className="bg-white dark:bg-[#1c2921] border border-transparent dark:border-[#34443a] p-2 sm:p-5 rounded-lg flex flex-col gap-2 shadow-xl">
                            <h1 className="rounded-xl px-2 py-1 bg-[#f3f5f1] dark:bg-[#26352d] flex justify-between font-semibold text-[#5c6a66] dark:text-[#aab8ae]">{upcomingExamHeading.map((item, index) => {
                                return (<span key={index} className="sm:flex sm:w-full sm:py-1">{item}</span>
                                )
                            })}</h1>
                            <div>
                                {upcomingExam.map((item, index) => {
                                    return (
                                        <div key={index} className={`ml-2 flex justify-between ${index !== upcomingExam.length - 1 ? "border-b-2 border-[#edf0e9] dark:border-[#34443a]" : ""}`}>
                                            <div className="flex w-full text-[#37453d] dark:text-[#d0dbd2] text-xs sm:text-sm font-medium py-2">{item.Date}</div>
                                            <div className="flex w-full text-[#37453d] dark:text-[#d0dbd2] text-xs sm:text-sm font-medium py-2">{item.Subject}</div>
                                            <div className="flex w-full text-[#37453d] dark:text-[#d0dbd2] text-xs sm:text-sm font-medium py-2">{item.Time}</div>
                                            <div className="flex w-full text-[#37453d] dark:text-[#d0dbd2] text-xs sm:text-sm font-medium py-2">{item.Venue}</div>
                                            <div className="flex justify-center items-center w-full text-[#37453d] dark:text-[#d0dbd2] text-xs font-medium sm:justify-start sm:py-2">
                                                <p className="w-fit rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900">
                                                    {item.Status}
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
        </div>
    )
}