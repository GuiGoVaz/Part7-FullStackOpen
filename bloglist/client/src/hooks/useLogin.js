import { useContext } from "react";
import LoginContext from "../components/LoginContext";

const useLogin = () => useContext(LoginContext);

export default useLogin;
