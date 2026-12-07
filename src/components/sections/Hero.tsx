import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";

const Hero = () => {
  return (
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h2" sx={{
            fontWeight: 800,
            fontSize: { xs: "2.2rem", md: "3.8rem" },
            textAlign: { xs: "center", md: "left" },
            lineHeight: 1.15,
            color: "#172554",
            mb: 3,
          }}
          >
            Explore the World, Your Way.
          </Typography>

          <Typography variant="h6" color="text.secondary" sx={{
            mb: 4,
            color: "#64748b",
            fontSize: { xs: "1rem", md: "1.1rem" },
            lineHeight: 1.8,
            fontWeight: 400,
          }}>
            Discover destinations, explore attractions,and create personalized
            travel plans.
          </Typography>

          <Stack
            direction="row"
            spacing={2}
            sx={{
              justifyContent: { xs: "center", md: "flex-start" },
            }}
          >
            <Button variant="contained" size="large" sx={{
              bgcolor: "#2563eb",
              borderRadius: 3,
              px: { xs: 2, md: 4 },
              whiteSpace: "nowrap",
              py: 1.5,
              textTransform: "none",
              fontWeight: 700,
              "&:hover": { bgcolor: "#1d4ed8" },
            }}>
              Start Planning
            </Button>

            <Button variant="outlined" size="large">
              Explore
            </Button>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box
            sx={{
              height: { xs: 260, md: 400 },
              width: "100%",
              backgroundImage:
                "url(https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 20px 50px rgba(15,23,42,0.12)",
              borderRadius: 4,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Hero;
