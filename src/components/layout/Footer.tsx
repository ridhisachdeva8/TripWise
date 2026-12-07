import { Box, Container, Link, Stack, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      sx={{
        bgcolor: "#172554",
        py: 6,
        mt: 8,
        color: "#ffffff",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
          }}
        >
          <Typography variant="h6" sx={{
            fontWeight: 800,
            fontSize: "1.6rem",
            color: "#ffffff",
          }}>
            TripWise ✈️
            <Typography
              sx={{
                color: "#cbd5e1",
                fontSize: "0.95rem",
                textAlign: "center",
              }}
            >
              Your journey, your way. Explore the world with TripWise.
            </Typography>
          </Typography>

          <Stack direction="row" spacing={3}>
            <Link href="#" underline="none" sx={{
              color: "#cbd5e1",
              fontWeight: 500,
              cursor: "pointer",
              "&:hover": {
                color: "#ffffff",
              },
            }}>
              Home
            </Link>

            <Link href="#" underline="none" sx={{
              color: "#cbd5e1",
              fontWeight: 500,
              cursor: "pointer",
              "&:hover": {
                color: "#ffffff",
              },
            }}>
              Destinations
            </Link>

            <Link href="#" underline="none" sx={{
              color: "#cbd5e1",
              fontWeight: 500,
              cursor: "pointer",
              "&:hover": {
                color: "#ffffff",
              },
            }}>
              About
            </Link>
          </Stack>

          <Typography variant="body2" sx={{
            color: "#94a3b8",
            fontSize: "0.85rem",
          }}>
            © 2026 TripWise. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
