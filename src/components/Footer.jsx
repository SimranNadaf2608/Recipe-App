import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Link,
  Grid,
} from "@mui/material";
import { Facebook, Pinterest, Instagram, Twitter } from "@mui/icons-material";

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#fff", mt: 8 }}>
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
