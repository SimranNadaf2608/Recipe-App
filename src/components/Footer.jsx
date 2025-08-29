import React, { useContext, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Link,
  Grid,
} from "@mui/material";
import { Facebook, Pinterest, Instagram, Twitter } from "@mui/icons-material";
import { EmailContext } from "../context/EmailContext"; // ✅

const Footer = () => {
  const { setEmail } = useContext(EmailContext); // ✅
  const [inputEmail, setInputEmail] = useState("");

  const handleSignup = () => {
    if (inputEmail.trim()) {
      setEmail(inputEmail);
      setInputEmail(""); // clear field
      alert("You've signed up! Check your profile."); // optional feedback
    }
  };

  return (
    <Box sx={{ backgroundColor: "#fff", mt: 8 }}>
      {/* Signup Section */}
      <Box textAlign="center" py={6} px={2}>
        <Typography variant="h5" fontWeight="bold">
          JOIN OUR SUPERFOOD! , BE WELL CULTURE.
        </Typography>
        <Typography variant="body1" color="text.secondary" mt={1}>
          Stay up-to-date with our latest recipes, cooking tips, seasonal meal ideas, and exclusive culinary updates.
        </Typography>

        <Box
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <TextField
            variant="outlined"
            placeholder="Enter your email address"
            size="small"
            value={inputEmail}
            onChange={(e) => setInputEmail(e.target.value)}
            sx={{ minWidth: 300 }}
          />
          <Button
            variant="contained"
            onClick={handleSignup}
            sx={{
              backgroundColor: "#333",
              color: "#fff",
              px: 4,
              py: 1,
              "&:hover": {
                backgroundColor: "#000",
              },
            }}
          >
            SIGN ME UP!
          </Button>
        </Box>
      </Box>

      {/* Social & Links */}
      <Box sx={{ backgroundColor: "#2c2c2c", color: "#fff", py: 4, px: 2 }}>
        <Box textAlign="center" mb={2}>
          <IconButton sx={{ color: "#7ED957" }}>
            <Facebook />
          </IconButton>
          <IconButton sx={{ color: "#7ED957" }}>
            <Pinterest />
          </IconButton>
          <IconButton sx={{ color: "#7ED957" }}>
            <Instagram />
          </IconButton>
          <IconButton sx={{ color: "#7ED957" }}>
            <Twitter />
          </IconButton>
        </Box>

        <Grid container justifyContent="center" spacing={2} sx={{ textAlign: "center" }}>
          <Grid item xs={12}>
            <Box display="flex" justifyContent="center" gap={3} flexWrap="wrap">
              {["HOME", "RECIPES", "ABOUT US", "COOKING TIPS", "CONTACT", "PROFILE"].map((text) => (
                <Link
                  key={text}
                  href={text === "HOME" ? "/" : `/${text.toLowerCase().replace(/ /g, "")}`}
                  underline="hover"
                  color="inherit"
                  variant="body2"
                  sx={{ fontWeight: 500 }}
                >
                  {text}
                </Link>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Bottom Bar */}
      <Box sx={{ backgroundColor: "#4B4453", color: "#FFF", textAlign: "center", py: 2 }}>
        <Typography variant="body2">
          HEALTHY FAST-CASUAL FOOD, CRAFTED WITH 💚 IN MINNEAPOLIS
        </Typography>
        <Typography variant="caption">
          ©AGRA CULTURE KITCHEN & PRESS | ALL RIGHTS RESERVED
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
