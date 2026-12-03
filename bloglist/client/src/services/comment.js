import axios from "axios";
const baseUrl = "/api/blogs";

const sendComment = async (comment, id) => {
  const response = await axios.post(baseUrl + `/${id}` + "/comments", comment);
  return response.data;
};
const getComments = async (id) => {
  const response = await axios.get(baseUrl + `/${id}` + "/comments");
  return response.data;
};

export default { sendComment, getComments };
