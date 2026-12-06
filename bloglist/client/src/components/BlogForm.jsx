import { Link } from "react-router-dom";
import { useBlogs } from "../hooks/useBlogs";

const BlogForm = () => {
  const { blogs = [] } = useBlogs();

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes);
  return (
    <ul>
      {sortedBlogs.map((blog) => {
        return (
          <li key={blog.id}>
            <Link
              to={`/blogs/${blog.id}`}
            >{`${blog.title} de ${blog.author}`}</Link>
          </li>
        );
      })}
    </ul>
  );
};
export default BlogForm;
