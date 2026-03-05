import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthProvider';
import { getMyEnrollments } from '../utils/enrollmentService';
import { getCourseProgress } from '../utils/lessonProgressService';

const Profile = () => {
  const { user } = useAuth();
  const [progressData, setProgressData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
      async function loadProgress() {
          try {
            const enrollment = await getMyEnrollments();
            const progressList = await Promise.all(
                enrollment.results.map(async (enroll)=>{
                  const progress = await getCourseProgress(enroll.course);
                  return progress;
                })
            );
            setProgressData(progressList)
          } catch (err) {
              console.error("Failed to load progress", err);
          }finally {
            setLoading(false);
          }
      }
      if (user?.role?.toLowerCase() === "student") {
        loadProgress();
      }
      
  },[user]);

  // if (loading) {
  //       return (
  //       <div className="min-h-screen flex flex-col items-center justify-center text-gray-700">
  //               <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
  //               <p className="mt-4 text-lg font-medium">Loading progress...</p>
  //       </div>
  //       );
  //   }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Please login to view your profile.
      </div>
    );
  }  

  return (
  <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4 md:p-8 text-white">

  <div className="max-w-5xl mx-auto bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-10">

    {/* Title */}
    <h1 className="text-2xl md:text-3xl font-bold mb-8 text-center">
      My Profile
    </h1>

    {/* User Info Card */}
    <div className="mb-10 bg-white/10 rounded-2xl p-6 text-center">
      <p className="text-lg leading-relaxed">
        <strong>Name:</strong> {user.username} <br />
        <strong>Email:</strong> {user.email} <br />
        <strong>Role:</strong> {user.role}
      </p>
    </div>

    {/* Loader */}
    {user?.role?.toLowerCase() === "student" && loading ? (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg font-medium">Loading progress...</p>
      </div>
    ) : (

      <>
        {user.role.toLowerCase() === "student" && (

          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-6 text-center">
              My Course Progress
            </h2>

            {progressData.length === 0 && (
              <p className="text-center text-white/80">
                No enrolled courses yet.
              </p>
            )}

            {/* Courses Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {progressData.map((course, index) => {

                const progress = course.progress_percentage || 0
                const radius = 50
                const stroke = 8
                const normalizedRadius = radius - stroke * 2
                const circumference = normalizedRadius * 2 * Math.PI
                const strokeDashoffset =
                  circumference - (progress / 100) * circumference

                return (

                  <div
                    key={index}
                    className="p-6 bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition"
                  >

                    <h3 className="text-lg font-semibold mb-4 text-center">
                      {course.course}
                    </h3>

                    {/* Circular Progress */}
                    <svg height={radius * 2} width={radius * 2}>
                      <circle
                        stroke="#e5e7eb"
                        fill="transparent"
                        strokeWidth={stroke}
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                      />

                      <circle
                        stroke="#22c55e"
                        fill="transparent"
                        strokeWidth={stroke}
                        strokeDasharray={circumference + " " + circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        r={normalizedRadius}
                        cx={radius}
                        cy={radius}
                        className="transition-all duration-1000"
                      />

                      <text
                        x="50%"
                        y="50%"
                        dominantBaseline="middle"
                        textAnchor="middle"
                        className="fill-white font-semibold text-sm"
                      >
                        {progress}%
                      </text>

                    </svg>

                    {/* Lesson info */}
                    <p className="mt-4 text-sm text-white/90 text-center">
                      {course.completed_lessons} / {course.total_lessons} lessons completed
                    </p>

                  </div>
                )
              })}

            </div>

          </div>

        )}
      </>
    )}

  </div>
</div>
  )
}

export default Profile
