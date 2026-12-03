import { createContext, useReducer } from "react";
import { setToken } from "../requests";
import persistentUser from "../services/persistentUser";

const LoginContext = createContext();

export default LoginContext;

const initialState = {
  user: null,
};

function loginReducer(state, action) {
  switch (action.type) {
    case "login":
      setToken(action.payload.user.token);
      persistentUser.saveUser(action.payload.user);

      return {
        user: action.payload.user,
      };
    case "logout":
      persistentUser.removeUser();

      return {
        user: null,
      };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export const LoginContextProvider = (props) => {
  const [state, dispatch] = useReducer(loginReducer, initialState);

  return (
    <LoginContext.Provider value={{ state, dispatch }}>
      {props.children}
    </LoginContext.Provider>
  );
};
