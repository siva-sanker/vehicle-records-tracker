import { Box, Typography, Button, Container } from "@mui/material";

function Intro() {
  return (
    <Box
      sx={{
        py: 12,
        textAlign: "center",
        color: "white",
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
        minHeight:'100dvh'
      }}
    >
      <Container>
        <Typography variant="h2" fontWeight="bold" gutterBottom>
          Smart Vehicle Management 🚗
        </Typography>

        <Typography variant="h6" sx={{ opacity: 0.8 }}>
          Track, manage, and never miss important vehicle updates again.
        </Typography>

        <Button
          variant="contained"
          size="large"
          sx={{
            mt: 4,
            px: 4,
            background: "#ff9800",
            "&:hover": { background: "#e68900" },
          }}
        >
          Get Started
        </Button>
      </Container>
    </Box>
  );
}

export default Intro;