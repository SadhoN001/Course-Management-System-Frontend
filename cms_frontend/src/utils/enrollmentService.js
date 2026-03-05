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

export async function enrollCourses(courseId) {
  try {
    const res = await axios.post(
      `${BACKEND_URL}/courses/${courseId}/enroll/`,
      {},
      { headers: getAuthHeader() }
    );

    return res.data;
  } catch (err) {
    console.error("Enrolled failed:", err);

    if (err.response) {
      throw err.response.data;
    } else {
      throw err;
    }
  }
}

export async function getMyEnrollments() {
  try {
    const res = await axios.get(
      `${BACKEND_URL}/my-enrollments/`,
      { headers: getAuthHeader() }
    );
    return res.data;
  } catch (err) {
    if (err.response) throw err.response.data;
    throw err;
  }
}