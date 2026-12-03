const baseUrl = "/api/blogs";

let token = null;

export const setToken = (newToken) => {
  token = `Bearer ${newToken}`;
};

export const getBlogs = async () => {
  const response = await fetch(baseUrl);
  if (!response.ok) {
    throw new Error("Failed to fetch blogs");
  }
  return await response.json();
};

export const createBlog = async (newBlog) => {
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(newBlog),
  };

  const response = await fetch(baseUrl, options);

  if (!response.ok) {
    throw new Error("Failed to create blog");
  }

  return await response.json();
};

export const updateBlog = async (blog) => {
  const options = {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: token },
    body: JSON.stringify(blog),
  };

  const response = await fetch(baseUrl + "/" + blog.id, options);
  if (!response.ok) {
    throw new Error("Failed to update blog");
  }

  return await response.json();
};

export const deleteBlog = async (id) => {
  const options = {
    method: "DELETE",
    headers: { "Content-Type": "application/json", Authorization: token },
  };

  const response = await fetch(baseUrl + "/" + id, options);
  if (!response.ok) {
    throw new Error("Failed to delete blog");
  }
};
