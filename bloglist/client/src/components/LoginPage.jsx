import LoginForm from "./LoginForm";
import loginService from "../services/login";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useNotify from "../hooks/useNotify";

import useLogin from "../hooks/useLogin";

const LoginPage = () => {
  const { dispatch: loginDispatch } = useLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { dispatch: notifyDispatch } = useNotify();

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      loginDispatch({
        type: "login",
        payload: {
          user: user,
        },
      });
      setUsername("");
      setPassword("");
      navigate("/");
    } catch {
      notifyDispatch({
        type: "error",
        payload: {
          text: `wrong username or password`,
        },
      });
      setTimeout(() => {
        notifyDispatch({ type: "RESET" });
      }, 5000);
    }
  };

  return (
    <div>
      <LoginForm
        handleLogin={handleLogin}
        username={username}
        setUsername={setUsername}
        password={password}
        setPassword={setPassword}
      />{" "}
    </div>
  );
};

export default LoginPage;
