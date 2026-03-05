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

export async function lessonList(courseId) {
    try {
        const res = await axios.get(`${BACKEND_URL}/courses/${courseId}/lessons/`);
        console.log(res.data)
        return res.data
    } catch (err) {
        console.error('Fetch course list failed:', err);
        if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Backend Error Data:", err.response.data);
        throw err.response.data;
        } else {
        throw err;
        }
    }
}

export async function createLesson(data) {
  try {
    const res = await axios.post(
      `${BACKEND_URL}/lessons/create/`,
      data,
      { headers: getAuthHeader() }
    );

    return res.data;
  } catch (err) {
    console.error("Create lesson failed:", err);

    if (err.response) {
      throw err.response.data;
    } else {
      throw err;
    }
  }
}

export async function updateLesson(lessonId, data) {
  try {
    const res = await axios.put(
      `${BACKEND_URL}/lessons/manage/${lessonId}`,
      data,
      { headers: getAuthHeader() }
    );

    return res.data;
  } catch (err) {
    console.error("Update lesson failed:", err);

    if (err.response) {
      throw err.response.data;
    } else {
      throw err;
    }
  }
}

export async function deleteLesson(lessonId) {
  try {
    const res = await axios.delete(
      `${BACKEND_URL}/lessons/manage/${lessonId}`,
      { headers: getAuthHeader() }
    );

    return res.data;
  } catch (err) {
    console.error("Delete lesson failed:", err);

    if (err.response) {
      throw err.response.data;
    } else {
      throw err;
    }
  }
}