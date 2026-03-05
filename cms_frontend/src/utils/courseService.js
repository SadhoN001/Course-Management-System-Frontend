import axios from "axios";
// const BACKEND_URL = 'http://127.0.0.1:8000'
const BACKEND_URL = 'https://course-management-system-1ql6.onrender.com'

export async function courseList(page = 1,  search = "") {
    try {
        // const storedUser = JSON.parse(localStorage.getItem("user"));
        const res = await axios.get(`${BACKEND_URL}/courses/`, {
          params: { page, search },
            // headers: {
            //     Authorization: `Bearer ${storedUser?.token}`,
            // }
        })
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

export async function courseDetail(courseId) {
    try {
      //  const storedUser = JSON.parse(localStorage.getItem("user"));
        const res = await axios.get(`${BACKEND_URL}/courses/${courseId}`, {
            // headers: {
            //     Authorization: `Bearer ${storedUser?.token}`,
            // }
        })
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

export async function courseCreate(params) {
    try {
       const storedUser = JSON.parse(localStorage.getItem("user"));
        const res = await axios.post(`${BACKEND_URL}/courses/create/`, params, {
            headers: {
                Authorization: `Bearer ${storedUser?.token}`,
            }
        })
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

//CourseManagerView
// Get single course detail 
export async function getCourseManage(courseId) {
  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const res = await axios.get(`${BACKEND_URL}/courses/manage/${courseId}`, {
     headers: { Authorization: `Bearer ${storedUser?.access}` },
    });
    return res.data;
  } catch (err) {
    console.error("Fetch course failed:", err);
    if (err.response) throw err.response.data;
    else throw err;
  }
}

// Update course
export async function updateCourseManage(courseId, data) {
  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const res = await axios.put(`${BACKEND_URL}/courses/manage/${courseId}`, data, {
      headers: {
        Authorization: `Bearer ${storedUser?.token}`,

      },
    });
    return res.data;
  } catch (err) {
    console.error("Update course failed:", err);
    if (err.response) throw err.response.data;
    else throw err;
  }
}

// Delete course
export async function deleteCourseManage(courseId) {
  try {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const res = await axios.delete(`${BACKEND_URL}/courses/manage/${courseId}`, {
      headers: { Authorization: `Bearer ${storedUser?.token}`, },
    });
    return res.data;
  } catch (err) {
    console.error("Delete course failed:", err);
    if (err.response) throw err.response.data;
    else throw err;
  }
}