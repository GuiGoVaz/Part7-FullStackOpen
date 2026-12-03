import axios from "axios";
const baseUrl = "/api/login";

const login = async (credentials) => {
  const response = await axios.post(baseUrl, credentials);
  return response.data;
};

const getUser = () => {
  const loggedUserJSON = window.localStorage.getItem("loggedBlogappUser");
  return loggedUserJSON;
};
const saveUser = (user) => {
  window.localStorage.setItem("loggedBlogappUser", JSON.stringify(user));
};
const removeUser = () => {
  window.localStorage.removeItem("loggedBlogappUser");
};

export default { getUser, saveUser, removeUser };
