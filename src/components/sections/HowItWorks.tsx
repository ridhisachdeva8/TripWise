import { Box, Container, Grid, Typography } from "@mui/material";
import {
  EditNote,
  AutoAwesome,
  Explore,
} from "@mui/icons-material";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <EditNote />,
      title: "Enter Your Preferences",
      description: "Choose your destination, budget, travel dates and preferences.",
    },
    {
      id: 2,
      icon: <AutoAwesome />,
      title: "Generate Your AI Itinerary",
      description: "Let TripWise create a personalized travel plan just for you.",
    },
    {
      id: 3,
      icon: <Explore />,
      title: "Explore Your Destination",
      description: "Discover places, view routes and enjoy your journey.",
    },
  ];
  return (
    <Box sx={{ py: 8, bgcolor: "#f8faff" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          align="center"
          sx={{
            fontWeight: 700,
            color: "#172554",
            mb: 2,
          }}
        >
          How It Works
        </Typography>

        <Typography
          align="center"
          sx={{ color: "#64748b", mb: 6 }}
        >
          Plan your perfect trip in just three simple steps.
        </Typography>

        <Grid container spacing={4}>
          {steps.map((step) => (
            <Grid key={step.id} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  textAlign: "center",
                  p: 3,
                  height: "100%",
                  bgcolor: "#fff",
                  borderRadius: 4,
                  border: "1px solid #e2e8f0",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 70,
                    height: 70,
                    mx: "auto",
                    mb: 2.5,
                    borderRadius: 3,
                    bgcolor: "#eff6ff",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "& svg": { fontSize: 36 },
                  }}
                >
                  {step.icon}
                </Box>

                <Typography
                  sx={{
                    color: "#2563eb",
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  STEP 0{step.id}
                </Typography>

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "#172554", mb: 1 }}
                >
                  {step.title}
                </Typography>

                <Typography sx={{ color: "#64748b", lineHeight: 1.7 }}>
                  {step.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default HowItWorks;