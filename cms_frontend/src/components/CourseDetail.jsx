import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';
import { courseDetail, deleteCourseManage } from '../utils/courseService';
import { lessonList } from '../utils/lessonService';
import { enrollCourses, getMyEnrollments } from '../utils/enrollmentService';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lessonsLoading, setLessonsLoading] = useState(true);
    const [error, setError] = useState("");

    const [isEnrolled, setIsEnrolled] = useState(false);
    const [enrollMessage, setEnrollMessage] = useState("");
    const [enrollLoading, setEnrollLoading] = useState(false);
    
  // Course part
    async function fetchCourse(params) {
        setLoading(true);
        setError("")
        
        try {
            const res = await courseDetail(id)
            setCourse(res)
        } catch (err) {
            console.error("Failed to fetch course:", err);
            setError("Failed to load course. Try again.");
            console.error("Backend Error Data:", err.response.data);
        }finally {
        setLoading(false);
      }
    }
    // Lesson part 
    async function loadLessons() {
      setLessonsLoading(true);
      try {
        const data = await lessonList(course.id);
        const allLessons = data.results ? data.results : data;
        setLessons(allLessons.sort((a,b) => a.order - b.order));
      } catch (err) {
        console.error("Failed to load lessons", err);
        setLessons([]);
      }finally {
        setLessonsLoading(false);
      }
    }
    // Enroll part 
    
    async function handleEnroll() {
      if (!course?.id) return;
      try {
        await enrollCourses(course.id);
        setIsEnrolled(true);
        setEnrollMessage("Successfully enrolled");
      } catch (err) {
        setEnrollMessage(err.message || "Already enrolled");
      }finally {
        setEnrollLoading(false);
      }
    };

    // Delete Course 
    async function handleDelete(params) {
        if(!window.confirm("Are you sure you want to delete this course?")) return
        try {
            await deleteCourseManage(course.id);
            alert("Course deleted successfully!");
            navigate("/course-list");
        } catch (err) {
            console.error("Delete failed:", err);
            alert("Failed to delete course. Try again.");
        }
    }

    useEffect(()=>{
        fetchCourse();
    },[id]);

    useEffect(()=>{
      if (!course?.id || user?.role?.toLowerCase() !== "student") return;

      async function checkEnrollment() {
        try {
          const data = await getMyEnrollments();
          const enrolled = data.results.some((enroll) => enroll.course === course.id);
          setIsEnrolled(enrolled);
        } catch (err) {
          console.error("Enrollment check failed", err);
        }
      }

      checkEnrollment();
    },[course, user]);

    useEffect(()=>{
      if (!course?.id) return;
      loadLessons();
    }, [course])

    const instructorName = course?.instructor?.split(" ")[0];

    if (loading) {
          return (
          <div className="min-h-screen flex flex-col items-center justify-center text-gray-700">
                  <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <p className="mt-4 text-lg font-medium">Loading course details...</p>
          </div>
        );
    }
    if (error) {
        return (
        <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
            {error}
        </div>
        );
    }
    if (!course) return <p>Loading course...</p>;
    const createdAt = new Date(course.created_at).toLocaleDateString("en-US",{
        year: "numeric",
        month: "long",
        day: "numeric",

    });



  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8">
      {/* Back Button */}
      <button
        onClick={() => navigate("/course-list")}
        className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >
        ← Back to Courses
      </button>

      {/* Thumbnail */}
      {course.thumbnail && (
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-64 object-cover rounded mb-6"
        />
      )}

      {/* Course Info */}
      {/* Title */}
  <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
    {course.title}
  </h1>

  {/* Description */}
  <p className="text-gray-600 leading-relaxed mb-6">
    {course.description}
  </p>

  {/* Course Info */}
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">

    {course.instructor && (
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-gray-500">Instructor</p>
        <p className="font-semibold text-gray-800">
          {course.instructor}
        </p>
      </div>
    )}

    <div className="bg-gray-50 p-4 rounded-lg">
      <p className="text-gray-500">Course ID</p>
      <p className="font-semibold text-gray-800">
        {course.id}
      </p>
    </div>

    {course.created_at && (
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-gray-500">Created At</p>
        <p className="font-semibold text-gray-800">
          {createdAt}
        </p>
      </div>
    )}

  </div>

      {user?.role?.toLowerCase() === "student" && (
        <div className="mt-6">
          {!isEnrolled ? (
            <button
              onClick={handleEnroll}
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700"
            >
              Enroll Now
            </button>
          ) : (
            <button
              onClick={() => navigate(`/my-learning`)}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Go To Course
            </button>
          )}
          {enrollMessage && <p className="mt-2 text-green-600">{enrollMessage}</p>}
        </div>
      )}

    {/* instructor  */}
        {user?.role?.toLowerCase() === "instructor" &&
        instructorName === user?.username && (
          <div className="mt-6 flex gap-4">
            <button
              onClick={() => navigate(`/course-edit/${course.id}`)}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        )}

        <h2 className="text-2xl font-bold mt-10 mb-6">Course Lessons</h2>
{lessonsLoading ? (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-medium text-gray-700">Loading lessons...</p>
    </div>
) : lessons.length === 0 ? (
  <p className="text-gray-500 text-center py-10">No lessons available.</p>
) : (
  <div className="space-y-4">
      {lessons.map((lesson) => (
        <div
          key={lesson.id}
          className="bg-white p-4 rounded-xl shadow border mb-4"
        >
          <h3 className="font-semibold text-lg">
            {lesson.order}. {lesson.title}
          </h3>
          <p className="text-sm text-gray-500">
            Duration: {lesson.duration} minutes
          </p>
        </div>
      ))}
      
  </div>
)}
      

      {user?.role?.toLowerCase() === "instructor" &&
        instructorName === user?.username && (
          <button
            onClick={() => navigate(`/courses/${course.id}/manage-lessons`)}
            className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Manage Lessons
          </button>
        )}


    </div>
  )
}

export default CourseDetail
