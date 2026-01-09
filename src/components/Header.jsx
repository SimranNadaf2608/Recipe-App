import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Recipes", path: "/recipes" },
  { label: "About us", path: "/aboutus" },
  { label: "Add recipe", path: "/add-recipe" },
];

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  return (
    <AppBar
      position="fixed"
      sx={{ backgroundColor: "#fff", color: "#000", boxShadow: "none" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Superfood!
        </Typography>

        {/* Navigation Items */}
        <Box display="flex" alignItems="center" gap={2}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              component={Link}
              to={item.path}
              color="inherit"
              sx={{ fontWeight: 600 }}
            >
              {item.label}
            </Button>
          ))}

          {/* Help Icon */}
          <IconButton
            component={Link}
            to="/Contact"
            color="inherit"
            sx={{ ml: 1 }}
          >
            <HelpOutlineIcon />
          </IconButton>

          {/* Profile Icon */}
          <IconButton
            component={Link}
            to="/profile"
            color="inherit"
            sx={{ ml: 1 }}
          >
            <AccountCircleIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
