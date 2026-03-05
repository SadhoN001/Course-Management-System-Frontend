import axios from "axios";
// const BACKEND_URL = 'http://127.0.0.1:8000'
const BACKEND_URL = 'https://course-management-system-1ql6.onrender.com'

// 🔐 Auth header helper
function getAuthHeader() {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  return {
    Authorization: `Bearer ${storedUser?.token}`,
  };
}

export async function markLessonComplete(lessonId) {
    try {
         const res = await axios.post(
            `${BACKEND_URL}/lessons/${lessonId}/complete/`,
            {},
            { headers: getAuthHeader() }
        );
    return res.data;
    } catch (err) {
        console.error("Mark lesson complete failed:", err);
        if (err.response) throw err.response.data;
        throw err;
    }
}

export async function getCourseProgress(courseId) {
  try {
    const res = await axios.get(`${BACKEND_URL}/courses/${courseId}/progress/`, {
      headers: getAuthHeader(),
    });
    return res.data;
  } catch (err) {
    console.error("Fetch course progress failed:", err);
    if (err.response) throw err.response.data;
    throw err;
  }
}