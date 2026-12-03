import { createContext, useReducer } from "react";

const NotifyContext = createContext();

export default NotifyContext;

const initialState = {
  text: "",
  type: "",
};

function notificationReducer(state, action) {
  switch (action.type) {
    case "success":
      return {
        text: action.payload.text,
        type: "success",
      };
    case "error":
      return {
        text: action.payload.text,
        type: "error",
      };
    case "RESET":
      return {
        text: "",
        type: "",
      };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

export const NotifyContextProvider = (props) => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  return (
    <NotifyContext.Provider value={{ state, dispatch }}>
      {props.children}
    </NotifyContext.Provider>
  );
};
