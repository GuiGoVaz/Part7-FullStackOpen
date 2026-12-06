import { useNavigate } from "react-router-dom";
import { Paper, Typography, Link, Button, Box, Stack } from "@mui/material";
import { useBlogs } from "../hooks/useBlogs";
import useLogin from "../hooks/useLogin";
import Comments from "./Comments";

const Blog = ({ blog }) => {
  const { updateBlog, deleteBlog } = useBlogs();
  const navigate = useNavigate();
  const { state: loginState } = useLogin();

  const handleLike = (blog) => {
    const updatedBlog = { ...blog };
    updatedBlog.likes = updatedBlog.likes + 1;
    updatedBlog.user = updatedBlog.user.id;
    updateBlog(updatedBlog);
  };

  const handleRemove = async (blog) => {
    if (window.confirm(`Remover blog ${blog.title} de ${blog.author}`)) {
      deleteBlog(blog.id);
      navigate("/");
    }
  };
  if (!blog) {
    return (
      <div>
        <h2>404-Página não encontrada</h2>
        <h2>Algo deu errado :(</h2>
        <h4>Por favor deixe um comentário de erro para Gui no discord</h4>
      </div>
    );
  }

  const canRemove =
    loginState.user &&
    blog.user &&
    loginState.user.username === blog.user.username;

  return (
    <Box sx={{ mt: 3, maxWidth: 650 }}>
      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderRadius: 2,
          borderColor: "#e2e5e8",
        }}
      >
        <Stack spacing={1.2}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#1a1a1a",
              lineHeight: 1.2,
            }}
          >
            {blog.title}
          </Typography>

          <Typography
            sx={{
              color: "#555",
              fontSize: "1.05rem",
            }}
          >
            de {blog.author}
          </Typography>

          <Box>
            <Link
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{
                color: "#1976d2",
                fontSize: "1rem",
              }}
            >
              {blog.url}
            </Link>
          </Box>

          <Typography
            sx={{
              color: "#444",
              fontSize: "0.95rem",
            }}
          >
            Adicionado por {blog.user.name || blog.user.username}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              pt: 0.5,
            }}
          >
            <Typography
              sx={{ fontWeight: 600, fontSize: "1rem", color: "#111" }}
            >
              {blog.likes} {blog.likes === 1 ? "like" : "likes"}
            </Typography>

            {loginState.user && (
              <Button
                variant="outlined"
                size="small"
                onClick={() => handleLike(blog)}
                sx={{
                  textTransform: "uppercase",
                  fontWeight: 600,
                  px: 1.5,
                  py: 0.3,
                  minWidth: "auto",
                }}
              >
                LIKE
              </Button>
            )}

            {canRemove && (
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => handleRemove(blog)}
                sx={{
                  textTransform: "uppercase",
                  fontWeight: 600,
                  px: 1.5,
                  py: 0.3,
                  minWidth: "auto",
                }}
              >
                REMOVER
              </Button>
            )}
          </Box>

          <Comments id={blog.id} />
        </Stack>
      </Paper>
    </Box>
  );
};
export default Blog;
