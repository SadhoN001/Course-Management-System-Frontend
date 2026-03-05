import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyEnrollments } from '../utils/enrollmentService';
import { courseList } from '../utils/courseService';

const MyEnrollment = () => {
    const navigate = useNavigate();
    const [enrollments, setEnrollments] = useState([]);
    // const [courses, setCourses] = useState({});
    const [loading, setLoading] = useState(true);

    async function loadEnrollment(params) {
        try {
            const data = await getMyEnrollments();
            setEnrollments(data.results)
        } catch (err) {
            console.error("Failed to load enrollments", err);
        }finally {
          setLoading(false);
        }
    }
    // async function loadCourses() {
    //   try {
    //     let page = 1
    //     const map = {};
    //     let data ;
        
    //     while (true){
    //         data = await courseList(page); 
    //         data.results.forEach((c) => {
    //         map[c.id] = c.title; 
    //       });
    //       if (!data.next) break;
    //       page++;
    //     }
      
    //     setCourses(map);
    //   } catch (err) {
    //     console.error("Failed to load courses", err);
    //   }
    // }

    useEffect(()=>{
        loadEnrollment();
        // loadCourses();
    }, []);
    if (loading) {
        return (
        <div className="min-h-screen flex flex-col items-center justify-center text-gray-700">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-lg font-medium">Loading My Enrollments...</p>
        </div>
        );
    }


  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">

  {/* Title */}
  <h1 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
    My Enrolled Courses
  </h1>

  {/* Empty State */}
  {enrollments.length === 0 && (
    <div className="bg-gray-50 border rounded-xl p-8 text-center">
      <p className="text-gray-500 text-lg">
        You have not enrolled in any courses yet.
      </p>
    </div>
  )}

  {/* Courses Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {enrollments.map((enroll) => (
      <div
        key={enroll.id}
        className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-lg transition"
      >

        <h3 className="font-semibold text-lg text-gray-800 mb-1">
            {enroll.course_title}
        </h3>

        <p className="text-sm text-gray-500 mb-2">
          Course ID: {typeof enroll.course === "object" ? enroll.course.id : enroll.course}
        </p>

        {/* Enroll Date */}
        <p className="text-sm text-gray-500 mb-4">
          Enrolled on:{" "}
          {new Date(enroll.enrolled_at).toLocaleDateString()}
        </p>

        {/* Button */}
        <button
          onClick={() => navigate(`/courses/${enroll.course}/lessons`)}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          View Lessons
        </button>

      </div>
    ))}
  </div>

</div>
  )
}

export default MyEnrollment
