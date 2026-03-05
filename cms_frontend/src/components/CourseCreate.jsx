import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthProvider';
import { courseCreate } from '../utils/courseService';
import { useNavigate } from 'react-router-dom';

const CourseCreate = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    if (user?.role !== 'instructor') {
      return <p className="text-red-500 text-center mt-10">Only instructors can create courses.</p>;
    }

    async function handleSubmit(e) {
         e.preventDefault();
         setError("");
         setSuccess("");

        if (!title || !description) {
          setError("Title and description are required.");
          return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("instructor", user.username);

        if (thumbnail) formData.append("thumbnail", thumbnail);

        try {
          await courseCreate(formData)
          setSuccess("Course created successfully!");
          setTimeout(() => navigate("/course-list"), 1500);
        } catch (err) {
          console.error(err);
          setError("Failed to create course. Try again.");

        }

    }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow-md mt-10">
      <h1 className="text-3xl font-bold mb-6">Create New Course</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            type="text"
            name="title"
            onChange={e=> setTitle(e.target.value)}
            placeholder="Enter course title"
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            name="description"
            onChange={e => setDescription(e.target.value)}
            placeholder="Enter course description"
            className="w-full border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
          />
        </div>

        {/* Thumbnail */}
        <div>
          <label className="block font-medium mb-1">Thumbnail</label>
          <input
            type="file"
            name="thumbnail"
            accept="image/*"
            onChange={e => setThumbnail(e.target.files[0])}
            className="w-full"
          />
          {thumbnail && (
            <img
              src={URL.createObjectURL(thumbnail)}
              alt="Preview"
              className="mt-3 h-40 object-cover rounded border"
            />
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Create Course
        </button>
      </form>
    </div>
    )
}

export default CourseCreate
