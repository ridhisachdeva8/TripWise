import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import {
  TravelExplore,
  WbSunny,
  AccountBalanceWallet,
} from "@mui/icons-material";
import { features } from "../../constants/features";

const Features = () => {
  const featureIcons = [
    <TravelExplore sx={{ fontSize: 35, color: "#2563eb" }} />,
    <WbSunny sx={{ fontSize: 35, color: "#2563eb" }} />,
    <AccountBalanceWallet sx={{ fontSize: 35, color: "#2563eb" }} />,
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: 700,
          mb: 5,
          color: "#172554",
        }}
      >
        Why Choose TripWise?
      </Typography>

      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid key={feature.id} size={{ xs: 12, md: 4 }}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                border: "1px solid #e2e8f0",
                borderRadius: 4,
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 30px rgba(15,23,42,0.10)",
                  borderColor: "#bfdbfe",
                },
              }}
            >
              <CardContent
                sx={{
                  p: 3,
                  textAlign: "center",
                  "&:last-child": { pb: 3 },
                }}
              >
                <Box
                  sx={{
                    width: 65,
                    height: 65,
                    mx: "auto",
                    mb: 2,
                    borderRadius: 3,
                    bgcolor: "#eff6ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {featureIcons[index]}
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#172554",
                    fontSize: "1.15rem",
                  }}
                >
                  {feature.title}
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{
                    mt: 1.5,
                    color: "#64748b",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                  }}
                >
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Features;
