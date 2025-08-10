import API from "../api/axios";

const register = (payload) => API.post("/auth/register", payload);
const login = (payload) => API.post("/auth/login", payload);

const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

const saveToken = (token) => localStorage.setItem("token", token);
const saveUser = (user) => localStorage.setItem("user", JSON.stringify(user));
const getUser = () => JSON.parse(localStorage.getItem("user"));

export default {
  register,
  login,
  logout,
  saveToken,
  saveUser,
  getUser
};
