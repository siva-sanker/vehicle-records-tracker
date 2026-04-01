import { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const handleSubmit = async () => {
    if (form.password !== form.confirm_password) {
      alert("Passwords do not match");
      return;
    }

    try {
      const payload = {
        username: form.username,
        first_name: form.first_name,
        last_name: form.last_name,
        email: form.email || '',
        password: form.password,
      };
      console.log(payload)
      await API.post("register/", payload);

      alert("Registration successful!");
      navigate("/login");

    } catch (err) {
      alert("Registration failed");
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
            Register 📝
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            Create your account to get started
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
            label="First Name"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, first_name: e.target.value })
            }
          />

          <TextField
            label="Last Name"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, last_name: e.target.value })
            }
          />

          <TextField
            label="Email (optional)"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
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

          <TextField
            label="Confirm Password"
            type="password"
            fullWidth
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, confirm_password: e.target.value })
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
            Register
          </Button>

          <Typography mt={2}>
            Already have an account?{" "}
            <span
              style={{ color: "#2a5298", cursor: "pointer" }}
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default Register;