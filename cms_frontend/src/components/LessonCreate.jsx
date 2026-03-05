import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthProvider';
import { useNavigate, useParams } from 'react-router-dom';
import { createLesson } from '../utils/lessonService';

const LessonCreate = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { courseId } = useParams();
    const [title, setTitle] = useState("");
    const [videoUrl, setVideoUrl] = useState("");
    const [duration, setDuration] = useState("");
    const [order, setOrder] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    if (user?.role !== "instructor") {
        return (
        <p className="text-red-500 text-center mt-10">
            Only instructors can create lessons.
        </p>
        );
    }
    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");
        if (!title || !videoUrl || !duration || !order) {
            setError("All fields are required.");
            return;
        }
        const lessonData = {
            title: title,
            video_url: videoUrl,
            duration: duration,
            order: order,
            course: courseId,
        };
        try {
            await createLesson(lessonData);
            setSuccess("Lesson created successfully!");
            navigate(`/courses/${courseId}/manage-lessons`)
        } catch (err) {
            console.error(err);
            setError("Failed to create lesson. Check order duplication.");
        }
    }
  return (
   <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-6">Create New Lesson</h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label className="block font-medium mb-1">Lesson Title</label>
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter lesson title"
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Video URL */}
        <div>
          <label className="block font-medium mb-1">Video URL</label>
          <input
            type="url"
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder="https://youtube.com/..."
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block font-medium mb-1">Duration (minutes)</label>
          <input
            type="number"
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Enter duration in minutes"
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Order */}
        <div>
          <label className="block font-medium mb-1">Lesson Order</label>
          <input
            type="number"
            onChange={(e) => setOrder(e.target.value)}
            placeholder="1, 2, 3..."
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Create Lesson
        </button>

        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-600">{success}</p>}
      </form>
    </div>
  )
}

export default LessonCreate
