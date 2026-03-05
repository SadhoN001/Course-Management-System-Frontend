import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';
import { lessonList } from '../utils/lessonService';
import { getMyEnrollments } from '../utils/enrollmentService';
import { markLessonComplete } from '../utils/lessonProgressService';
import ReactPlayer from 'react-player';

const LessonViewer = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [lessons, setLessons] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isEnrolled, setIsEnrolled] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [completedLessons, setCompletedLessons] = useState([]);
    const [loading, setLoading] = useState(true);

    const currentLesson = lessons[currentIndex];

    //load lesson for the course
    async function loadLesson(params) {
        try {
            const res = await lessonList(courseId);
            const lessons = res?.results ? res.results : Array.isArray(res) ? res : [res]; 
            setLessons(lessons.sort((a, b) => a.order - b.order));
        } catch (err) {
            console.error("Failed to load lessons:", err);
        }finally {
          setLoading(false);
        }
    }
    //check student is enrolled
    async function checkEnrollment(params) {
        if(user?.role?.toLowerCase() !== "student") return;
        try {
            const enrollments = await getMyEnrollments();
            const enrolled = enrollments.results.some(
                (e) => e.course === parseInt(courseId)
            );
            setIsEnrolled(enrolled);
            if(!enrolled){
                setMessage("You are not enrolled in this course")
            }
        } catch (err) {
            console.error("Enrollment check failed:", err);
            setError("Enrollment check failed:");
        }
    }
    // Mark lesson
    async function handleComplete() {
        if(!currentLesson) return;
        try {
            await markLessonComplete(currentLesson.id);
            // duplicate prevent
            setCompletedLessons(prev =>
                prev.includes(currentLesson.id)
                    ? prev
                    : [...prev, currentLesson.id]
            );

            setMessage("Lesson marked as complete!");
        } catch (err) {
            console.error("Mark complete failed:", err);
            setMessage("Could not mark lesson as complete.");
        }
    }
    // Navigation buttons
    const handleNext = () =>{
        if(currentIndex < lessons.length - 1) setCurrentIndex(currentIndex + 1);
        setMessage("");
    };
    const handlePrev = () =>{
        if(currentIndex > 0) setCurrentIndex(currentIndex - 1)
          setMessage("");
    };

    useEffect(()=>{
        checkEnrollment();
        loadLesson();
    },[courseId, user]);
// console.log(currentLesson.video_url);
// console.log(currentLesson?.video_url);
     if (loading) {
        return (
        <div className="min-h-screen flex flex-col items-center justify-center text-gray-700">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-lg font-medium">Please wait...</p>
        </div>
        );
    }
    if (!user) return <p>Please login to view lessons.</p>;
    
    if (!isEnrolled){
    return (

      <div className="max-w-4xl mx-auto mt-10 text-center text-red-500">
        {message || "You are not enrolled in this course or Login again"}
      </div>
    );}

    if (lessons.length === 0)
    return <p className="mt-10 text-center">No lessons available.</p>;


return (
   <div className="max-w-7xl mx-auto mt-6 md:mt-10 p-4 md:p-6">

  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

    {/* LEFT SIDE - VIDEO SECTION */}
    <div className="lg:col-span-2 bg-white p-4 md:p-6 rounded-xl shadow-md">

      <h1 className="text-xl md:text-2xl font-bold mb-4">
        Lesson {currentLesson.order}: {currentLesson.title}
      </h1>

      {/* Responsive Video */}
      {currentLesson?.video_url ? (
        <div className="w-full aspect-video">
          <iframe
            className="w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${currentLesson.video_url
              .split("/")
              .pop()
              .split("?")[0]}`}
            title={currentLesson.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="text-gray-500">No video available.</p>
      )}

      <p className="text-gray-600 mt-4 text-sm md:text-base">
        Duration: {currentLesson.duration} minutes
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-3 mt-4">

        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`px-4 py-2 rounded text-sm md:text-base ${
            currentIndex === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex === lessons.length - 1}
          className={`px-4 py-2 rounded text-sm md:text-base ${
            currentIndex === lessons.length - 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-500 text-white hover:bg-blue-600"
          }`}
        >
          Next
        </button>

        <button
          onClick={handleComplete}
          className="px-4 py-2 bg-green-600 text-white rounded text-sm md:text-base hover:bg-green-700"
        >
          Mark Complete
        </button>

      </div>

      {message && (
        <p className="text-green-600 mt-3 text-sm">{message}</p>
      )}
    </div>


    {/* RIGHT SIDE - LESSON LIST */}
    <div className="bg-white p-4 rounded-xl shadow-md lg:h-[550px] lg:overflow-y-auto">

      <h2 className="text-lg md:text-xl font-semibold mb-4">
        Course Lessons
      </h2>

      {lessons.map((lesson, index) => {

        const isActive = index === currentIndex
        const isCompleted = completedLessons.includes(lesson.id)

        return (
          <div
            key={lesson.id}
            onClick={() => {
              setCurrentIndex(index)
              setMessage("")
            }}
            className={`p-3 mb-2 rounded cursor-pointer transition border
              ${isActive ? "bg-blue-100 border-blue-500" : ""}
              ${isCompleted ? "bg-green-100 border-green-500" : ""}
              ${
                !isActive && !isCompleted
                  ? "hover:bg-gray-100 border-transparent"
                  : ""
              }
            `}
          >

            <div className="flex justify-between items-center">

              <div>
                <p className="font-medium text-sm md:text-base">
                  {lesson.order}. {lesson.title}
                </p>

                <p className="text-xs md:text-sm text-gray-500">
                  {lesson.duration} mins
                </p>
              </div>

              {isCompleted && (
                <span className="text-green-600 font-bold text-lg">
                  ✔
                </span>
              )}

            </div>

          </div>
        )
      })}

    </div>

  </div>

</div>
  )
}

export default LessonViewer
