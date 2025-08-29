import React from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Avatar,
  IconButton,
} from "@mui/material";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Aboutus() {
  const testimonials = [
    {
      name: "Priya S.",
      quote:
        "FoodRecipe has made my life so much easier! As a beginner, I now feel confident cooking healthy meals every day.",
      avatar: "https://randomuser.me/api/portraits/women/21.jpg",
    },
    {
      name: "Amit K.",
      quote:
        "I love the variety and how simple the instructions are. It’s my go‑to app before I step into the kitchen.",
      avatar: "https://randomuser.me/api/portraits/men/30.jpg",
    },
    {
      name: "Sneha R.",
      quote:
        "From quick snacks to full meals, everything turns out delicious. Plus, the UI is beautiful!",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    },
    {
      name: "Zahid A.",
      quote:
        "Top-notch content and super helpful for people who want to stay healthy.",
      avatar: "https://randomuser.me/api/portraits/men/42.jpg",
    },
    {
      name: "Meena T.",
      quote:
        "As a college student, this site saves me so much money and time!",
      avatar: "https://randomuser.me/api/portraits/women/45.jpg",
    },
  ];

  const NextArrow = (props) => (
    <IconButton
      onClick={props.onClick}
      sx={{
        position: "absolute",
        top: "40%",
        right: -20,
        zIndex: 1,
        backgroundColor: "#ffffff",
        boxShadow: 2,
        "&:hover": { backgroundColor: "#c8e6c9" },
      }}
    >
      <ArrowForwardIos />
    </IconButton>
  );

  const PrevArrow = (props) => (
    <IconButton
      onClick={props.onClick}
      sx={{
        position: "absolute",
        top: "40%",
        left: -20,
        zIndex: 1,
        backgroundColor: "#ffffff",
        boxShadow: 2,
        "&:hover": { backgroundColor: "#c8e6c9" },
      }}
    >
      <ArrowBackIos />
    </IconButton>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 960, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box sx={{ backgroundColor: "#fff", pb: 8, mt: 10 }}>
      {/* ✅ Hero Section WITHOUT image */}
      <Box
        sx={{
          backgroundColor: "#f1f8e9",
          py: 8,
          px: { xs: 3, md: 12 },
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          ABOUT US
        </Typography>
        <Typography variant="body1" color="text.secondary" maxWidth="md" mx="auto">
          FoodRecipe began with a dream: to make cooking healthy, joyful, and simple
          for everyone. We combine diverse cuisine, creative inspiration, and
          step-by-step guides to help you cook with confidence.
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          mt={2}
          maxWidth="md"
          mx="auto"
        >
          Whether you're a beginner or an expert in the kitchen, our platform is
          here to spice up your meals and elevate your skills.
        </Typography>
      </Box>

      {/* ✅ Our Story Section */}
      <Grid
        container
        spacing={6}
        sx={{ px: { xs: 3, md: 12 }, mt: 10 }}
        alignItems="center"
      >
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight={700} mb={2}>
            OUR STORY
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome to FoodRecipe — your digital kitchen partner. Our story
            began with a passion to share tasty, nutritious, and easy‑to‑cook
            meals with the world.
          </Typography>
          <Typography variant="body1" color="text.secondary" mt={2}>
            Whether you’re a home cook or a culinary explorer, FoodRecipe helps
            you discover diverse flavours, sharpen your skills, and enjoy every
            bite along the way.
          </Typography>
        </Grid>
      </Grid>

      {/* ✅ Team Section */}
      <Box sx={{ px: { xs: 3, md: 12 }, mt: 10 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          MEET OUR TEAM
        </Typography>
        <Grid container spacing={4} justifyContent="center" mt={2}>
          {[
            {
              name: "SARA JONES",
              role: "Founder",
              img: "https://randomuser.me/api/portraits/women/1.jpg",
            },
            {
              name: "DAVID SMITH",
              role: "Head Chef",
              img: "https://randomuser.me/api/portraits/men/10.jpg",
            },
            {
              name: "EMILY CLARK",
              role: "Nutritionist",
              img: "https://randomuser.me/api/portraits/women/9.jpg",
            },
            {
              name: "JOHN DOE",
              role: "Nutritionist",
              img: "https://randomuser.me/api/portraits/men/12.jpg",
            },
          ].map((m, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Paper sx={{ p: 3, textAlign: "center", borderRadius: 3 }}>
                <Avatar
                  src={m.img}
                  sx={{ width: 100, height: 100, mx: "auto", mb: 2 }}
                />
                <Typography variant="h6">{m.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {m.role}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ✅ Testimonials Carousel */}
      <Box sx={{ px: { xs: 3, md: 12 }, mt: 12, position: "relative" }}>
        <Typography variant="h5" fontWeight={700} gutterBottom textAlign="center">
          WHAT OUR USERS SAY
        </Typography>
        <Box sx={{ mt: 4 }}>
          <Slider {...sliderSettings}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    mx: 2,
                    my: 2,
                    height: "100%",
                    borderRadius: 3,
                    textAlign: "center",
                    boxShadow: 3,
                    minHeight: 280,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <Avatar
                    src={t.avatar}
                    sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
                  />
                  <Typography variant="subtitle1" fontWeight={600} mb={1}>
                    {t.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    “{t.quote}”
                  </Typography>
                </Paper>
              </motion.div>
            ))}
          </Slider>
        </Box>
      </Box>
    </Box>
  );
}
