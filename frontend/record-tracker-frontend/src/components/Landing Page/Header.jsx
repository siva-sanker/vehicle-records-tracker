import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          🚗 Vehicle Tracker
        </Typography>

        <div>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button
            variant="contained"
            sx={{
              ml: 2,
              background: "#ff9800",
              "&:hover": { background: "#e68900" },
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default Header;