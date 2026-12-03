import { Alert } from "@mui/material";
import useNotify from "../hooks/useNotify";

const Notification = () => {
  const { state } = useNotify();
  if (state.text === null) {
    return null;
  }

  return (
    <Alert style={{ marginTop: 10, marginBottom: 10 }} severity={state.type}>
      {state.text}
    </Alert>
  );
};

export default Notification;
