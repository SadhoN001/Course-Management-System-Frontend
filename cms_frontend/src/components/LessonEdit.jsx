import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthProvider';
import { useNavigate, useParams } from 'react-router-dom';
import { lessonList, updateLesson } from '../utils/lessonService';

const LessonEdit = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { lessonId, courseId } = useParams();

    const [title, setTitle] = useState("");
    const [videoUrl, setVideoUrl] = useState("");
    const [duration, setDuration] = useState("");
    const [order, setOrder] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    if (user?.role !== "instructor") {
        return (
            <p className="text-red-500 text-center mt-10">
                Only instructors can edit lessons.
            </p>
            );
    }

     async function fetchLesson() {
      try {
        const lessons = await lessonList(courseId);
        const lesson = lessons.find(l => l.id === parseInt(lessonId));

        if (lesson) {
          setTitle(lesson.title);
          setVideoUrl(lesson.video_url);
          setDuration(lesson.duration);
          setOrder(lesson.order);
        }
      } catch (err) {
        console.error(err);
      }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!title || !videoUrl || !duration || !order) {
            setError("All fields are required.");
            return;
        }
        const updatedData = {
            course: courseId,
            title,
            video_url: videoUrl,
            duration,
            order,
        };

        try {
            await updateLesson(lessonId, updatedData);
            setSuccess("Lesson updated successfully!");
            navigate(`/courses/${courseId}/manage-lessons`);
        } catch (err) {
            console.error(err);
            setError("Update failed. Maybe duplicate order.");
        }
        
    }
    
    useEffect(()=>{
        fetchLesson();
    },[lessonId, courseId]);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-6">Edit Lesson</h1>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <div>
          <label className="block font-medium mb-1">Lesson Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Video URL */}
        <div>
          <label className="block font-medium mb-1">Video URL</label>
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block font-medium mb-1">Duration (minutes)</label>
          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Order */}
        <div>
          <label className="block font-medium mb-1">Lesson Order</label>
          <input
            type="number"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Update Lesson
        </button>

        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-600">{success}</p>}
      </form>
    </div>
  )
}

export default LessonEdit
