import { Box, Typography, Grid, Container, Paper } from "@mui/material";

function WhyUs() {
  const items = [
    { title: "⏰ Never Miss Expiry", desc: "Automated reminders for documents." },
    { title: "🔐 Secure System", desc: "Role-based access & permissions." },
    { title: "📊 Easy Dashboard", desc: "Manage everything in one place." },
  ];

  return (
    <Box sx={{ py: 10,minHeight:'100dvh' }}>
      <Container>
        <Typography variant="h4" textAlign="center" fontWeight="bold">
          Why Choose Us?
        </Typography>

        <Grid container spacing={4} mt={4}>
          {items.map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  textAlign: "center",
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-10px)",
                    boxShadow: 6,
                  },
                }}
              >
                <Typography variant="h6">{item.title}</Typography>
                <Typography color="text.secondary" mt={1}>
                  {item.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default WhyUs;