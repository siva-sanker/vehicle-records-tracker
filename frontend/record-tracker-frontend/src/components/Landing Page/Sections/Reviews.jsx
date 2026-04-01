import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Container,
} from "@mui/material";

function Reviews() {
  return (
    <Box
      sx={{
        py: 10,
        background: "linear-gradient(135deg, #2a5298, #1e3c72)",
        color: "white",minHeight:'100dvh'
      }}
    >
      <Container>
        <Typography variant="h4" textAlign="center" fontWeight="bold">
          What Our Users Say
        </Typography>

        <Grid container spacing={4} mt={4}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} md={4} key={item}>
              <Card
                sx={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                  color: "white",
                  borderRadius: 3,
                }}
              >
                <CardContent>
                  <Typography>
                    "This system saved me from missing my RC renewal. Super useful!"
                  </Typography>
                  <Typography mt={2} fontWeight="bold">
                    - User {item}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Reviews;