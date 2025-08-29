import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  InputBase,
  Box,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Recipes", path: "/recipes" },
  { label: "About us", path: "/aboutus" },
  { label: "Contact", path: "/Contact" },
  { label: "Profile", path: "/Profile" },
];

const Header = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      navigate("/recipes");
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{ backgroundColor: "#fff", color: "#000", boxShadow: "none" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Superfood!
        </Typography>

        <div>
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
        </div>

       
      </Toolbar>
    </AppBar>
  );
};

export default Header;
