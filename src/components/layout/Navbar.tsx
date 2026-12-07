import { AppBar, Toolbar, Typography, Button, Box, IconButton, Menu, MenuItem, } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import type { MouseEvent } from "react";
const Navbar = () => {

  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };
  return (
    <AppBar position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #e2e8f0",
        color: "#172554",
      }}>

      <Toolbar sx={{
        minHeight: "76px !important",
        maxWidth: "1050px",
        width: "100%",
        mx: "auto",
        px: { xs: 2, md: 4 },
      }}>
        <Typography
          variant="h6"
          onClick={() => navigate("/")}
          sx={{
            flexGrow: 1,
            fontWeight: 800,
            fontSize: "1.5rem",
            color: "#172554",
            letterSpacing: "-0.5px",
            cursor: "pointer",
          }}
        >
          TripWise ✈️
        </Typography>
        <Box sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          gap: 0.5,
        }}>

          <Button color="inherit" sx={{
            color: "#475569",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: 2,
            px: 2,
            "&:hover": {
              bgcolor: "#eff6ff",
              color: "#2563eb",
            },
          }}>Home</Button>
          <Button color="inherit" sx={{
            color: "#475569",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: 2,
            px: 2,
            "&:hover": {
              bgcolor: "#eff6ff",
              color: "#2563eb",
            },
          }}>Destinations</Button>
          <Button color="inherit" sx={{
            color: "#475569",
            fontWeight: 600,
            textTransform: "none",
            borderRadius: 2,
            px: 2,
            "&:hover": {
              bgcolor: "#eff6ff",
              color: "#2563eb",
            },
          }}>About</Button>
          <Button
            color="inherit"
            onClick={() => navigate("/my-trips")}
            sx={{
              color: "#475569",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: 2,
              px: 2,
              "&:hover": {
                bgcolor: "#eff6ff",
                color: "#2563eb",
              },
            }}
          >
            My Trips
          </Button>

          <Button variant="contained"
            onClick={() => navigate("/create-trip")}
            sx={{
              bgcolor: "#2563eb",
              color: "#fff",
              px: 3,
              py: 1.2,
              borderRadius: 2.5,
              fontWeight: 700,
              textTransform: "none",
              boxShadow: "0 5px 15px rgba(37,99,235,0.2)",
              "&:hover": {
                bgcolor: "#1d4ed8",
              },
            }}>
            Plan Trip
          </Button>
        </Box>
        {/* Mobile Navigation */}
        <Box sx={{ display: { xs: "flex", md: "none" } }}>
          <IconButton
            onClick={handleMenuOpen}
            color="primary"
            aria-label="open navigation menu"
          >
            <MenuIcon />
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={() => {
              navigate("/");
              handleMenuClose();
            }}>
              Home
            </MenuItem>

            <MenuItem onClick={handleMenuClose}>
              Destinations
            </MenuItem>

            <MenuItem onClick={handleMenuClose}>
              About
            </MenuItem>

            <MenuItem onClick={() => {
              navigate("/my-trips");
              handleMenuClose();
            }}>
              My Trips
            </MenuItem>

            <MenuItem onClick={() => {
              navigate("/create-trip");
              handleMenuClose();
            }}>
              Plan Trip
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;