import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthProvider';
import { courseDetail, updateCourseManage } from '../utils/courseService';

const CourseEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [thumbnail, setThumbnail] = useState(null);
    const [currentThumbnail, setCurrentThumbnail] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    async function fetchCourse(params) {
        try {
            const res = await courseDetail(id);
            setTitle(res.title);
            setDescription(res.description);
            setCurrentThumbnail(res.thumbnail);
        } catch (err) {
            console.error("Failed to Load Course :", err);
            setError("Failed to load Course")
        }finally{
            setLoading(false)
        }
    }
    useEffect(()=>{
        fetchCourse();
    },[id]);

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setSuccess("");

        if(!title || !description){
            setError("Title and description are required.");
            return;
        }
        try {
            let data;
            if(thumbnail){
                data = new FormData();
                data.append("title", title);
                data.append("description", description);
                data.append("thumbnail", thumbnail);
            } else{
                data = { title, description };
            }
            await updateCourseManage(id, data);
            setSuccess("Course updated successfully!");
            navigate(`/course-detail/${id}`);

        } catch (err) {
            console.error("Update failed:", err);
            setError("Failed to update course.");

        }
    }
    if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow rounded mt-10">
        <button
        onClick={() => navigate(`/course-detail/${id}`)}
        className="mb-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
      >
        ← Back to Courses
      </button>
      <h1 className="text-3xl font-bold mb-6">Edit Course</h1>

      {error && <p className="text-red-500 mb-3">{error}</p>}
      {success && <p className="text-green-500 mb-3">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Thumbnail</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
          />

          {/* Current Image */}
          {currentThumbnail && !thumbnail && (
            <img
              src={currentThumbnail}
              alt="Current"
              className="mt-3 h-40 object-cover rounded border"
            />
          )}

          {/* Preview New Image */}
          {thumbnail && (
            <img
              src={URL.createObjectURL(thumbnail)}
              alt="Preview"
              className="mt-3 h-40 object-cover rounded border"
            />
          )}
        </div>

        <button
          type="submit"
          className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Update Course
        </button>

      </form>
    </div>
  )
}

export default CourseEdit
