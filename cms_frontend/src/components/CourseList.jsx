import React, { useEffect, useState } from 'react'
import { courseList } from '../utils/courseService'
import { useAuth } from '../contexts/AuthProvider'
import { useNavigate } from 'react-router-dom'

const CourseCard = ({course})=>{
  const navigate = useNavigate();

  return (
    <div className="bg-white/20 backdrop-blur-lg rounded-xl shadow-md overflow-hidden hover:scale-105 transform transition duration-300 cursor-pointer" onClick={()=> navigate(`/course-detail/${course.id}`)}>
      {/* Thumbnail */}
      {course.thumbnail && (
        <img 
          src={`${course.thumbnail}`}    
          alt={course.title} 
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4 text-black text-center">
        {/* ID */}
        <p className="text-xs mb-1 text-black">Course-ID: {course.id}</p>
        {/* Title */}
        <h2 className="text-lg font-bold">{course.title}</h2>
      </div>
    </div>
  )    
}

const CourseList = () => {
    const {user} = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [page, setPage]= useState(1);
    const [nextPage, setNextPage] = useState(null);
    const [prevPage, setPrevPage] = useState(null);
    const [search, setSearch] = useState("");
      

    async function fetchCourse(pageNumber = 1) {
        setLoading(true)
        setError("") 
        try {
            const res = await courseList(pageNumber, search);
            setCourses(res.results);
            setNextPage(res.next);
            setPrevPage(res.previous);
            setPage(pageNumber);   
        } catch (err) {
            console.error("Failed to fetch courses:", err)
            setError("Failed to load courses. Please try again.")
        }finally {
            setLoading(false) 
        }
        
    }

    useEffect(()=>{
        fetchCourse(1);
    },[])

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-gray-700">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="mt-4 text-lg font-medium">Loading courses...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
                {error}
            </div>
        )
    }

  return (
    <>
    <div>
      <div className="max-w-7xl mx-auto p-4">

       <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={() => fetchCourse(1)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 w-full sm:w-auto"
        >
          Search
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-6">All Courses</h1>
        {user?.role === 'instructor' && (
        <button
          onClick={() => navigate('/course-create')}
          className="bg-purple-600 hover:bg-purple-700 mb-4 text-white px-4 py-2 rounded-lg shadow-md transition"
        >
          Create Course
        </button>
      )}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {courses.map(c => <CourseCard key={c.id} course={c}/>)}
      </div>
    </div>
    </div>
    
    <div className="flex items-center justify-center space-x-4 mt-8">
  {/* Previous Button */}
  <button
    onClick={() => fetchCourse(page - 1)}
    disabled={!prevPage}
    className={`px-4 py-2 rounded-lg transition font-medium ${
      prevPage
        ? "bg-blue-500 text-white hover:bg-blue-600"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }`}
  >
    &larr; Previous
  </button>

  {/* Current Page */}
  <span className="px-4 py-2 font-semibold text-gray-700 bg-gray-100 rounded-lg">
    Page {page}
  </span>

  {/* Next Button */}
  <button
    onClick={() => fetchCourse(page + 1)}
    disabled={!nextPage}
    className={`px-4 py-2 rounded-lg transition font-medium ${
      nextPage
        ? "bg-blue-500 text-white hover:bg-blue-600"
        : "bg-gray-300 text-gray-500 cursor-not-allowed"
    }`}
  >
    Next &rarr;
  </button>
</div>

    </>
  )
}

export default CourseList
