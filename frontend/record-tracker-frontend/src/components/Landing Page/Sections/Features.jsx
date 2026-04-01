import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
} from "@mui/material";

function Features() {
  const features = [
    "Vehicle Tracking",
    "Expiry Alerts",
    "Admin Dashboard",
    "User Permissions",
  ];

  return (
    <Box sx={{ py: 10, bgcolor: "#f4f6f8" ,minHeight:'100dvh'}}>
      <Container>
        <Typography variant="h4" textAlign="center" fontWeight="bold">
          Features
        </Typography>

        <Grid container spacing={4} mt={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={3} key={index}>
              <Card
                sx={{
                  textAlign: "center",
                  p: 3,
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": {
                    background: "#2a5298",
                    color: "white",
                    transform: "scale(1.05)",
                  },
                }}
              >
                <CardContent>
                  <Typography variant="h6">{feature}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Features;