export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  // redirect to login
  window.location.href = "/login";
};
