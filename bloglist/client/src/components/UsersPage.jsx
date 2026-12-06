import "./UsersPage.css";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import userService from "../services/users";
const BlogsPage = () => {
  const [users, setUsers] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const response = await userService.getUsers();
      setUsers(response);
    }
    fetchData();
  }, []);
  if (!users) {
    return <div>Carregando</div>;
  }
  return (
    <div>
      <h1>Usuários</h1>
      <table className="users-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Nome de usuário</th>
            <th>Blogs criados</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            return (
              <tr key={user.id}>
                <td>
                  <Link to={`/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.username}</td>
                <td>{user.blogs.length}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default BlogsPage;
