import { useState, useEffect } from "react";
import userService from "../services/users";

const User = ({ userId }) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const users = await userService.getUsers();
      setUser(users.find((user) => user.id === userId));
    }
    fetchData();
  }, []);
  if (!user) {
    return <div>Loading</div>;
  }
  return (
    <div>
      <h2>{user.name}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs.map((blog) => {
          return <li key={blog.id}>{blog.title}</li>;
        })}
      </ul>
    </div>
  );
};

export default User;
