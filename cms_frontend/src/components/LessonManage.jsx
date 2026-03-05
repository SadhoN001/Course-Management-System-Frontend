import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';
import { deleteLesson, lessonList } from '../utils/lessonService';

const LessonManage = () => {
    const { courseId } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        loadLessons();
    }, []);
    async function loadLessons() {
      setLoading(true)
        try {
          const data = await lessonList(courseId);
          const allLessons = data.results ? data.results : data; 
          setLessons(allLessons.sort((a, b) => a.order - b.order));
        } catch (error) {
          console.error("Error loading lessons:", error);
        } finally {
          setLoading(false); 
        }
    }
    async function handleDelete(id) {
        const confirmDelete = window.confirm("Are you sure you want to delete this lesson?");
        if (!confirmDelete) return;
        await deleteLesson(id);
        loadLessons();
    }
  return (
    <div className="max-w-6xl mx-auto mt-10 px-4 md:px-6">

  {/* Back Button */}
  <button
    onClick={() => navigate(`/course-detail/${courseId}`)}
    className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
  >
    ← Back to Course Details
  </button>

  <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
    Manage Lessons
  </h1>

  {/* Add Lesson Button */}
  <div className="mb-6 text-right">
    <button
      onClick={() => (window.location.href = `/lesson-create/${courseId}`)}
      className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
    >
      Add Lesson
    </button>
  </div>

  {/* Loader */}
  {loading ? (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-medium text-gray-700">Loading...</p>
    </div>
  ) : (
    <div className="space-y-4 mb-4">

      {/* Empty State */}
      {lessons.length === 0 && (
        <p className="text-center text-gray-500">No lessons available.</p>
      )}

      {/* Lessons List */}
      {lessons.map((lesson) => (
        <div
          key={lesson.id}
          className="bg-white p-4 md:p-5 rounded-xl shadow-md border flex flex-col sm:flex-row justify-between items-start sm:items-center transition hover:shadow-lg"
        >
          <div className="mb-3 sm:mb-0">
            <h3 className="font-semibold text-lg text-gray-800">
              {lesson.order}. {lesson.title}
            </h3>
            <p className="text-sm text-gray-500">
              {lesson.duration} minutes
            </p>
          </div>

          <div className="flex gap-2 sm:gap-3 flex-wrap">
            <button
              onClick={() => navigate(`/lesson-edit/${courseId}/${lesson.id}`)}
              className="bg-yellow-500 text-white px-3 py-1 md:px-4 md:py-1 rounded hover:bg-yellow-600 transition"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(lesson.id)}
              className="bg-red-600 text-white px-3 py-1 md:px-4 md:py-1 rounded hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

    </div>
  )}

</div>  
  )
}

export default LessonManage
