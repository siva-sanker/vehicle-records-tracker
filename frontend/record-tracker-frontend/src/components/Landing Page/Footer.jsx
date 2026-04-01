import {
  Box,
  Typography,
  Grid,
  IconButton,
} from "@mui/material";
import { Facebook, LinkedIn, GitHub } from "@mui/icons-material";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#0f2027",
        color: "white",
        pt: 6,
        pb: 3,
        px: 2,
      }}
    >
      <Grid container spacing={4} justifyContent="center">
        
        {/* About */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" fontWeight="bold">
            🚗 Vehicle Tracker
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, opacity: 0.7 }}>
            Manage your vehicles, track documents, and never miss important updates.
          </Typography>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" fontWeight="bold">
            Quick Links
          </Typography>
          <Typography sx={{ mt: 1, cursor: "pointer", opacity: 0.8 }}>
            Home
          </Typography>
          <Typography sx={{ cursor: "pointer", opacity: 0.8 }}>
            Features
          </Typography>
          <Typography sx={{ cursor: "pointer", opacity: 0.8 }}>
            Login
          </Typography>
        </Grid>

        {/* Contact */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" fontWeight="bold">
            Contact
          </Typography>
          <Typography sx={{ mt: 1, opacity: 0.7 }}>
            Email: mesivasanker@gmail.com
          </Typography>

          {/* Social Icons */}
          <Box sx={{ mt: 1 }}>
            <IconButton color="inherit">
              <Facebook />
            </IconButton>
            <IconButton color="inherit">
              <LinkedIn />
            </IconButton>
            <IconButton color="inherit">
              <GitHub />
            </IconButton>
          </Box>
        </Grid>

      </Grid>

      {/* Bottom */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          mt: 4,
          pt: 2,
          textAlign: "center",
        }}
      >
        <Typography variant="body2" sx={{ opacity: 0.6 }}>
          © 2026 Vehicle Tracker. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;