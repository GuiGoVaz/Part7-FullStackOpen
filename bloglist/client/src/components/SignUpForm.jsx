import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography, Alert, Link } from "@mui/material";
import PasswordField from "./PasswordField";
import userService from "../services/users";
import loginService from "../services/login";
import useLogin from "../hooks/useLogin";

const SignUpForm = () => {
  const { dispatch: loginDispatch } = useLogin();
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const passwordsMismatch =
    confirmPassword.length > 0 && password !== confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (password.length < 3) {
      setError("Password must be at least 3 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      // 1. Create the user
      await userService.create({ username, name, password });

      // 2. Nice UX touch: automatically log them in right after sign up!
      const user = await loginService.login({ username, password });
      loginDispatch({
        type: "login",
        payload: {
          user: user,
        },
      });
      navigate("/");
    } catch (err) {
      // Show backend validation errors (e.g., "username must be unique")
      setError(err.response?.data?.error || "Could not create account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mt: 4 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Create an account
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Name"
          variant="standard"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          label="Username"
          variant="standard"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <PasswordField
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <PasswordField
          label="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={passwordsMismatch}
          helperText={passwordsMismatch ? "Passwords do not match" : ""}
          required
        />

        <Button
          type="submit"
          variant="contained"
          disabled={loading || passwordsMismatch}
          sx={{ mt: 1, alignSelf: "flex-start" }}
        >
          {loading ? "Creating..." : "Sign Up"}
        </Button>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Already have an account?{" "}
          <Link component={RouterLink} to="/login">
            Log in
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default SignUpForm;
