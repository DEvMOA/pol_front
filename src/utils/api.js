import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_ENDPOINT || process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      const currentPath = window.location.pathname;
      // Don't redirect if already on login or signup page
      if (currentPath !== "/login" && currentPath !== "/signup") {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

// Auth API
export const authAPI = {
  register: (data) => apiClient.post("/auth/register", data),
  login: (data) => apiClient.post("/auth/login", data),
  getProfile: () => apiClient.get("/user/current-user"),
  logout: () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  },
};

// User API
export const userAPI = {
  getAllUsers: () => apiClient.get("/users"),
  updateUserRole: (userId, role) =>
    apiClient.put(`/users/${userId}/role`, { role }),
  deleteUser: (userId) => apiClient.delete(`/users/${userId}`),
};

// Instructor API
export const instructorAPI = {
  requestInstructor: () => apiClient.post("/instructor/request"),
  getInstructorStatus: () => apiClient.get("/instructor/status"),
  getPendingRequests: () => apiClient.get("/instructor/pending"),
  approveRequest: (userId) => apiClient.post(`/instructor/approve/${userId}`),
  rejectRequest: (userId) => apiClient.post(`/instructor/reject/${userId}`),
  getTaughtCourses: () => apiClient.get("/me/taught-courses"),
  getPostedCourses: () => apiClient.get("/me/posted-courses"),
};

// Course API
export const courseAPI = {
  getAllCourses: () => apiClient.get("/all-courses"),
  getCategoryCourses: (params) => apiClient.get("/courses", { params }),
  searchCourses: (query) => apiClient.get("/courses/search", { params: { q: query } }),
  getCourseCategories: () => apiClient.get("/course-categories"),
  getCourse: (data) => apiClient.post("/get-course", data),
  createCourse: (data) => apiClient.post("/create-course", data),
  updateCourse: (id, data) => apiClient.put(`/course/${id}`, data),
  enrollCourse: (id) => apiClient.post(`/courses/${id}/enroll`),
  getMyCourses: () => apiClient.get("/courses/my-courses"),
};

// Cart API
export const cartAPI = {
  getCart: () => apiClient.get("/cart"),
  addToCart: (courseId) => apiClient.post("/cart", { courseId }),
  removeFromCart: (courseId) => apiClient.delete(`/cart/${courseId}`),
  clearCart: () => apiClient.delete("/cart"),
};

// Wishlist API
export const wishlistAPI = {
  getWishlist: () => apiClient.get("/wishlist"),
  addToWishlist: (courseId) => apiClient.post("/wishlist", { courseId }),
  removeFromWishlist: (courseId) => apiClient.delete(`/wishlist/${courseId}`),
};

export default apiClient;
