// Auth utility functions

export const setToken = (token) => {
  localStorage.setItem("token", token);
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const removeToken = () => {
  localStorage.removeItem("token");
};

export const isAuthenticated = () => {
  return !!getToken();
};

// Role checks
export const ROLES = {
  STUDENT: "Student",
  INSTRUCTOR: "Instructor",
  ADMIN: "Admin",
};

export const hasRole = (user, role) => {
  if (!user || !user.role) return false;
  // Handle both array and string formats
  if (Array.isArray(user.role)) {
    return user.role.includes(role);
  }
  return user.role === role;
};

export const isStudent = (user) => {
  return hasRole(user, ROLES.STUDENT);
};

export const isInstructor = (user) => {
  return hasRole(user, ROLES.INSTRUCTOR);
};

export const isAdmin = (user) => {
  return hasRole(user, ROLES.ADMIN);
};

export const canCreateCourse = (user) => {
  return isInstructor(user) && user.instructorStatus === "approved";
};

// Instructor status checks
export const INSTRUCTOR_STATUS = {
  NONE: "none",
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

export const canRequestInstructor = (user) => {
  if (!user) return false;
  return (
    !user.instructorStatus || user.instructorStatus === INSTRUCTOR_STATUS.NONE
  );
};

export const isPendingInstructor = (user) => {
  return user?.instructorStatus === INSTRUCTOR_STATUS.PENDING;
};

export const isApprovedInstructor = (user) => {
  return user?.instructorStatus === INSTRUCTOR_STATUS.APPROVED;
};

export const isRejectedInstructor = (user) => {
  return user?.instructorStatus === INSTRUCTOR_STATUS.REJECTED;
};
