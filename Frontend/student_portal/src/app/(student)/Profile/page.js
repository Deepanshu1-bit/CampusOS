'use client'
import axios from 'axios';
import { PencilLine, } from 'lucide-react'
import { useEffect, useState } from 'react';

export default function ProfilePage() {


  const filters = ['Personal_Details', 'Academic_Details', 'Contact_Information']
  const [activeTab, setActiveTab] = useState('Personal_Details')
  const [profileData, setprofileData] = useState(null)
  const [loading, setLoading] = useState(true);

  const Personal_Details = [
    { Full_Name: profileData?.student.personalDetails.fullName },
    {
      Date_Of_Birth: new Date(profileData?.student.personalDetails.dob).toLocaleDateString("en-IN", {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    },
    { Gender: profileData?.student.personalDetails.gender },
    { Blood_Group: profileData?.student.personalDetails.bloodGroup },
    { Email_Address: profileData?.student.contactInformation.email },
    { Phone_Number: `+91 ${profileData?.student.contactInformation.phoneNumber}` },
    { Address: profileData?.student.contactInformation.address },
    { Nationality: profileData?.student.contactInformation.country }
  ]
  const Academic_Details = [
    { Course: `${profileData?.student.academicDetails.course} - ${profileData?.student.academicDetails.department}` },
    { Student_ID: profileData?.student.academicDetails.studentID },
    { University: profileData?.student.academicDetails.university },
    { College_Name: profileData?.student.academicDetails.collegeName },
    {
      Current_Year: `${profileData?.student.academicDetails.currentYear}${profileData?.student.academicDetails.currentYear == 1 ? 'st' :
        profileData?.student.academicDetails.currentYear == 2 ? 'nd' :
          profileData?.student.academicDetails.currentYear == 3 ? 'rd' : 'th'}`
    },
    { Semester: profileData?.student.academicDetails.semester },
    { Admission_Year: profileData?.student.academicDetails.admissionYear },
    { Enrollment_Status: profileData?.student.academicDetails.enrollmentStatus }
  ];
  const Contact_Information = [
    { Email_Address: profileData?.student.contactInformation.email },
    { Phone_Number: `+91 ${profileData?.student.contactInformation.phoneNumber}`},
    { Address:  profileData?.student.contactInformation.address  },
    { City: profileData?.student.contactInformation.city },
    { State: profileData?.student.contactInformation.state },
    { Country: profileData?.student.contactInformation.country },
    { Emergency_Contact: `+91 ${profileData?.student.contactInformation.emergencyContact}` },
    { Guardian_Name: profileData?.student.contactInformation.guardianName }
  ];
  useEffect(() => {
    const profileApi = async () => {
      try {
        const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/dashboard`, { withCredentials: true })
        const result = res.data

        const { success, data, message } = result
        if (success) {
          setprofileData(data)
          console.log(data);
          console.log(message);
        }
      } catch (error) {
        console.log('Error occure in dashboard(Profile) Api: ', error)
      } finally {
        setLoading(false)
      }
    }
    profileApi()
  }, [])
  return (
    <div>{loading ? (<p className="flex min-h-screen items-center justify-center text-[#849088] dark:text-[#aab8ae]">Loading...</p >) : (
        <div className="min-h-screen bg-[#f3f5f1] dark:bg-[#111c16] flex flex-col gap-5 w-full shrink-0 px-4 pt-7 pb-20 sm:px-6 lg:px-8 lg:py-7 overflow-hidden">
          <div className="flex justify-between items-center">
            <div className="shrink-0">
              <h1 className="text-2xl font-bold text-[#111c16] dark:text-[#f3f5f1] sm:text-2xl">
                My Profile
              </h1>

              <p className="mt-1 text-sm text-[#849088] dark:text-[#aab8ae]">
                Your personal and academic details
              </p>
            </div>
          </div>

          <div className='bg-white dark:bg-[#1c2921] shadow-xl rounded-xl p-5 flex flex-col items-end'>
            <div className="flex items-center bg-white dark:bg-[#26352d] rounded-lg p-1 gap-2 text-[11px] shrink-0 border-2 text-[#111c16] dark:text-[#f3f5f1] border-gray-300 dark:border-[#526458] font-semibold md:text-xs">
              <PencilLine className='size-3 md:size-4' />Edit Profile
            </div>

            <div className='w-full flex flex-col gap-5 md:flex-row md:justify-between md:mt-5'>
              <div className='flex flex-col gap-5 items-center justify-center md:flex-row  '>
                <div className="shadow-xl flex size-25 items-center justify-center rounded-full bg-[#d7e8dc] dark:bg-[#344b3b] text-[30px] font-bold tracking-wide text-[#47765c] dark:text-[#d1e5d5] md:size-25 md:text-4xl">
                  {profileData?.student?.personalDetails?.fullName?.split(" ").map(name => name[0]).join("").toUpperCase()}
                </div>

                <div className="flex flex-col items-center md:items-start">
                  <p className="text-lg font-bold leading-tight text-[#111c16] dark:text-[#f3f5f1] md:text-xl">
                    {profileData?.student.personalDetails.fullName}
                  </p>
                  <p className="text-xs leading-5 text-[#77847d] dark:text-[#aab8ae] md:text-[13px]">
                    {/* B.Tech in Computer Science */}
                    {`${profileData?.student.academicDetails.course} in ${profileData?.student.academicDetails.course.department}`}
                  </p>
                  <p className="text-xs leading-5 text-[#77847d] dark:text-[#aab8ae] md:text-[13px]">
                    {`Student ID: ${profileData?.student.academicDetails.studentID} · ${profileData?.student.academicDetails.currentYear}${profileData?.student.academicDetails.currentYear == 1 ? 'st' :
                      profileData?.student.academicDetails.currentYear == 2 ? 'nd' :
                        profileData?.student.academicDetails.currentYear == 3 ? 'rd' : 'th'} Year`}
                  </p>
                  <div className='p-1 px-2 shadow-xl font-semibold text-[10px] text-[#347653] dark:text-[#b8e0c3] bg-[#d7e8dc] dark:bg-[#344b3b] rounded-2xl mt-2 flex items-center gap-1'>
                    <p className='p-1 rounded-full bg-[#0afa76]' />{`${profileData?.student.academicDetails.enrollmentStatus}`}
                  </div>
                </div>

              </div>
              <div className='shadow-xl flex-col pt-5 pl-5 pb-10 gap-15 hidden bg-[#d7e8dc] dark:bg-[#263b2e] rounded-xl md:flex md:w-70 lg:w-85'>
                <p className='font-semibold leading-6 text-[#111c16] dark:text-[#f3f5f1] text-base'>“Curious mind,<br />
                  brighter future.”</p>
                <p className='border-2 w-10 border-[#A8C2B3] dark:border-[#607e69]'></p>
              </div>
            </div>
          </div>

          <div className='flex gap-3 sm:gap-4 md:gap-5'>{filters.map((item, index) => {
            return (
              <div key={index} className=''>
                <p onClick={() => { setActiveTab(item) }} className={`${(activeTab == item) ? 'border-b-2 border-[#A8C2B3] dark:border-[#8cae96] bg-[#d4e7db] dark:bg-[#344b3b] shadow-xl text-[#17231b] dark:text-[#f3f5f1]' : 'border-b-2 border-white dark:border-[#1c2921] bg-white dark:bg-[#1c2921] text-[#77847d] dark:text-[#aab8ae] hover:border-b-[#A8C2B3] dark:hover:border-b-[#8cae96]'} rounded-t-xl p-2 px-1.5 shrink-0 hover:border-b-2 hover:border-b-[#A8C2B3] cursor-pointer text-xs font-semibold md:text-[13px] md:font-medium`}>{item}</p>
              </div>
            )
          })}
          </div>

          <div className='bg-white dark:bg-[#1c2921] rounded-xl p-5 shadow-xl'>
            <div className='grid grid-cols-1 md:gap-x-5 grid-rows-8 md:grid-cols-2 md:grid-rows-4 '>
              {(activeTab === 'Personal_Details'
                ? Personal_Details
                : activeTab === 'Academic_Details'
                  ? Academic_Details
                  : Contact_Information).map((item, index) => {
                    return (
                      <div key={index} className='border-b-2 border-b-[#9fae95] dark:border-b-[#526458] flex justify-between items-center h-13'>
                        <p className='text-[#77847d] dark:text-[#aab8ae] text-xs font-medium md:text-[13px]'>{Object.keys(item)}</p>
                        <p className='w-50 flex justify-start text-[13px] font-medium text-[#111c16] dark:text-[#f3f5f1]'>{Object.values(item)}</p>
                      </div>
                    )
                  })}
            </div>
          </div>
        </div>
      )
    }</div>
  );
}
