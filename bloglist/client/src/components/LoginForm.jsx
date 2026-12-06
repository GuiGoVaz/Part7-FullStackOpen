import { Box, Typography, TextField, Button, Link } from "@mui/material";
import Notification from "./Notification";
import { Link as RouterLink } from "react-router-dom";
import PasswordField from "./PasswordField";

const LoginForm = (props) => {
  const inputStyle = {
    fontSize: "1rem",
    "& .MuiInput-underline:before": {
      borderBottomColor: "#ccc", // default underline color
    },
    "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
      borderBottomColor: "#999", // hover underline color
    },
  };

  return (
    <Box
      component="form"
      onSubmit={props.handleLogin}
      sx={{
        width: 260,
        display: "flex",
        flexDirection: "column",
        gap: 2.5,
        p: 2,
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontWeight: 700,
          color: "#111",
          mb: 1,
        }}
      >
        Logar no aplicativo
        <Notification />
      </Typography>

      <TextField
        variant="standard"
        placeholder="nome de usuário"
        value={props.username}
        onChange={({ target }) => props.setUsername(target.value)}
        fullWidth
        sx={inputStyle}
      />
      <PasswordField
        label="senha"
        value={props.password}
        onChange={(e) => props.setPassword(e.target.value)}
        required
      />

      <Box sx={{ mt: 1 }}>
        <Button
          type="submit"
          variant="contained"
          disableElevation={false}
          sx={{
            bgcolor: "#1976d2",
            textTransform: "uppercase",
            fontWeight: 600,
            letterSpacing: "0.5px",
            px: 2.5,
            py: 1,
            borderRadius: "4px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            "&:hover": {
              bgcolor: "#1565c0",
            },
          }}
        >
          LOGIN
        </Button>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Não tem uma conta?{" "}
        <Link
          component={RouterLink}
          to="/signup"
          underline="none"
          sx={{
            color: "primary.main", // #1976d2
            fontWeight: 600,
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              width: "0%",
              height: "2px",
              bottom: -2,
              left: 0,
              backgroundColor: "primary.main",
              transition: "width 0.25s ease",
            },
            "&:hover::after": {
              width: "100%",
            },
          }}
        >
          Registre-se
        </Link>
      </Typography>
    </Box>
  );
};

export default LoginForm;
