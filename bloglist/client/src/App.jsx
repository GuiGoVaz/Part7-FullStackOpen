import { useEffect } from "react";
import BlogsPage from "./components/BlogsPage";
import { Routes, Route, Link, useMatch } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import Blog from "./components/Blog";
import User from "./components/User";
import CreateBlogForm from "./components/CreateBlogForm";
import { useNavigate } from "react-router-dom";
import { Container, AppBar, Toolbar, Button, Typography } from "@mui/material";
import { ErrorBoundary } from "react-error-boundary";
import { ErrorFallback } from "./components/ErrorFallback";
import useNotify from "./hooks/useNotify";
import { useBlogs } from "./hooks/useBlogs";
import useLogin from "./hooks/useLogin";
import UsersPage from "./components/UsersPage";
import persistentUser from "./services/persistentUser";
import SignUpForm from "./components/SignUpForm";

const App = () => {
  const navigate = useNavigate();
  const { dispatch: notifyDispatch } = useNotify();
  const { state: loginState, dispatch: loginDispatch } = useLogin();
  const { blogs, isPending, addBlog: addBlogToServer } = useBlogs();

  useEffect(() => {
    const loggedUserJSON = persistentUser.getUser();
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON);
      loginDispatch({
        type: "login",
        payload: {
          user: user,
        },
      });
    }
  }, []);

  const logout = () => {
    loginDispatch({ type: "logout" });
  };
  const handleCreateBlog = async (blogObject) => {
    addBlogToServer(blogObject, {
      onSuccess: () => {
        notifyDispatch({
          type: "success",
          payload: {
            text: `a new blog ${blogObject.title} by ${blogObject.author} added`,
          },
        });
        setTimeout(() => {
          notifyDispatch({ type: "RESET" });
        }, 5000);
        navigate("/");
      },
      onError: () => {
        notifyDispatch({
          type: "error",
          payload: { text: `missing title or url` },
        });
        setTimeout(() => {
          notifyDispatch({ type: "RESET" });
        }, 5000);
        throw new Error("missing title or url");
      },
    });
  };

  const style = { "&:hover": { bgcolor: "rgba(255,255,255,0.3)" } };
  const match = useMatch("/blogs/:id");
  const matchUser = useMatch("/users/:id");

  if (isPending) {
    return <div>loading data...</div>;
  }

  const blog = match ? blogs.find((blog) => blog.id === match.params.id) : null;
  const userId = matchUser ? matchUser.params.id : null;

  return (
    <Container>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Blog App
          </Typography>
          <Button color="inherit" component={Link} to="/" sx={style}>
            blogs
          </Button>
          <Button color="inherit" component={Link} to="/users" sx={style}>
            users
          </Button>
          {loginState.user && (
            <Button color="inherit" component={Link} to="/create" sx={style}>
              novo blog
            </Button>
          )}
          {!loginState.user && (
            <Button color="inherit" component={Link} to="/login" sx={style}>
              entrar
            </Button>
          )}
          {loginState.user && (
            <Button color="inherit" onClick={logout} sx={style}>
              sair
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Routes>
        <Route
          path="/login"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <LoginPage />
            </ErrorBoundary>
          }
        />
        <Route
          path="/"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <BlogsPage />
            </ErrorBoundary>
          }
        />
        <Route
          path="/users"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <UsersPage />
            </ErrorBoundary>
          }
        />
        <Route
          path="/create"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <CreateBlogForm handleCreateBlog={handleCreateBlog} />
            </ErrorBoundary>
          }
        />
        <Route
          path="/blogs/:id"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <Blog blog={blog} />
            </ErrorBoundary>
          }
        />
        <Route
          path="/users/:id"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <User userId={userId} />
            </ErrorBoundary>
          }
        />
        <Route
          path="/signup"
          element={
            <ErrorBoundary FallbackComponent={ErrorFallback}>
              <SignUpForm />
            </ErrorBoundary>
          }
        />
        <Route
          path="*"
          element={
            <div>
              <h2>404-Page not found</h2>
              <h2>Something went wrong :(</h2>
              <h4>Please make a bug report to mluukkai in Discord</h4>
            </div>
          }
        />
      </Routes>
    </Container>
  );
};

export default App;
