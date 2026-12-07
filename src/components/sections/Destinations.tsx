import {
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { destinations } from "../../constants/destinations";
const Destinations = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography
        variant="h4"
        align="center"
        sx={{
          fontWeight: 700,
          mb: 5,
          color: "#172554"
        }}
      >
        Popular Destinations
      </Typography>

      <Grid container spacing={3}>
        {destinations.map((destination) => (
          <Grid key={destination.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              elevation={0}
              sx={{
                height: "100%",
                borderRadius: 4,
                overflow: "hidden",
                border: "1px solid #e2e8f0",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 30px rgba(15,23,42,0.12)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={destination.image}
                alt={destination.name}
                sx={{
                  height: 230,
                  transition: "transform 0.4s ease",
                  "&:hover": {
                    transform: "scale(1.04)",
                  },
                }}
              />

              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: "#172554",
                    mb: 0.5,
                  }}>
                  {destination.name}
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  {destination.country}
                </Typography>

                <Button variant="contained"
                  fullWidth
                  sx={{
                    mt: 1,
                    py: 1.2,
                    borderRadius: 2.5,
                    bgcolor: "#2563eb",
                    textTransform: "none",
                    fontWeight: 600,
                    "&:hover": {
                      bgcolor: "#1d4ed8",
                    },
                  }}>
                  Explore
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Destinations;
