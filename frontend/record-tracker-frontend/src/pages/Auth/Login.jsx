import { useState, useContext } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import API from "../../api/axios";
import { AuthContext } from "../../auth/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      const res = await API.post("login/", form);
      console.log(res)
      login(res.data);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful!")
      // redirect based on role
      // if (res.data.user.role === "admin") {
      //   navigate("/admin/dashboard");
      // } else {
      //   navigate("/user/dashboard");
      // }

    } catch (err) {
      alert("Invalid username or password");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={6}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Login 🔐
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Welcome back! Please login to continue
          </Typography>

          <TextField
            label="Username"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              py: 1.2,
              fontWeight: "bold",
              background: "#2a5298",
              "&:hover": { background: "#1e3c72" },
            }}
            onClick={handleSubmit}
          >
            Login
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default Login;