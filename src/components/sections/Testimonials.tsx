import { Avatar, Box, Container, Grid, Rating, Typography } from "@mui/material";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Delhi, India",
    review:
      "TripWise made planning my vacation so easy. I loved having my itinerary organized in one place!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    location: "Mumbai, India",
    review:
      "The personalized itinerary saved me so much planning time. A really useful travel companion!",
    rating: 5,
  },
  {
    id: 3,
    name: "Ananya Mehta",
    location: "Pune, India",
    review:
      "I loved how easy it was to plan my trip according to my budget and preferences.",
    rating: 4,
  },
];
const Testimonials = () => {
  return (
    <Box sx={{ py: 10 }}>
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
          What Travelers Say
        </Typography>

        <Typography
          align="center"
          sx={{ color: "#64748b", mb: 6 }}
        >
          Experiences that make every journey special.
        </Typography>

        <Grid container spacing={3}>
          {testimonials.map((item) => (
            <Grid key={item.id} size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  height: "100%",
                  p: 3,
                  border: "1px solid #e2e8f0",
                  borderRadius: 4,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 12px 30px rgba(15,23,42,0.08)",
                  },
                }}
              >
                <Rating value={item.rating} readOnly />

                <Typography
                  sx={{
                    mt: 2,
                    mb: 3,
                    color: "#64748b",
                    lineHeight: 1.8,
                  }}
                >
                  "{item.review}"
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: "#2563eb",
                      fontWeight: 600,
                    }}
                  >
                    {item.name.charAt(0)}
                  </Avatar>

                  <Box>
                    <Typography sx={{
                      fontWeight: 700,
                      color: "#172554",
                    }}>
                      {item.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {item.location}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default Testimonials;