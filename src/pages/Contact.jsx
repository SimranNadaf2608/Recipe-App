import React, { useState } from "react";
import {
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Snackbar,
  Alert,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmailIcon from "@mui/icons-material/Email";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [snackOpen, setSnackOpen] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSnackOpen(true);
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", color: "#333", pb: 10, mx: 3 }}>
      {/* Hero */}
      <Box
        sx={{
          height: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          background: "linear-gradient(135deg, #f9f9f9, #e0f2f1)",
          px: 2,
        }}
      >
        <Typography variant="h3" fontWeight="bold" color="#333">
          CONTACT&nbsp;US
        </Typography>
        <Typography
          variant="body1"
          sx={{ mt: 2, maxWidth: 600, color: "#555" }}
        >
          Reach out for feedback, queries, suggestions, or collaboration ideas.
        </Typography>
      </Box>

      {/* Info boxes */}
      <Grid
        container
        spacing={3}
        justifyContent="center"
        sx={{ px: { xs: 2, md: 12 }, mt: -6, mb: 8 }}
      >
        {[
          {
            icon: <LocationOnIcon fontSize="large" sx={{ color: "#26a69a" }} />,
            title: "Office Location",
            text: "123 Recipe St, Flavor Town, USA",
          },
          {
            icon: <AccessTimeIcon fontSize="large" sx={{ color: "#26a69a" }} />,
            title: "Working Hours",
            text: "Mon – Fri: 10 am – 6 pm",
          },
          {
            icon: <EmailIcon fontSize="large" sx={{ color: "#26a69a" }} />,
            title: "Communication",
            text: "support@superfood.com",
          },
        ].map((info, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Paper sx={{ p: 3, backgroundColor: "#ffffff", boxShadow: 2 }}>
              {info.icon}
              <Typography variant="h6" sx={{ mt: 1 }}>
                {info.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {info.text}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Form + text */}
      <Grid
        container
        spacing={4}
        sx={{ px: { xs: 2, md: 12 } }}
        alignItems="flex-start"
      >
        {/* Form card */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, backgroundColor: "#fff", boxShadow: 3 }}>
            <Typography variant="h6" mb={2} color="#333">
              What’s your name?
            </Typography>

            <TextField
              fullWidth
              name="name"
              label="Your Name"
              variant="outlined"
              margin="normal"
              value={form.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              fullWidth
              name="email"
              label="Your Email"
              variant="outlined"
              margin="normal"
              value={form.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />

            <TextField
              fullWidth
              name="message"
              label="Message"
              multiline
              rows={4}
              variant="outlined"
              margin="normal"
              value={form.message}
              onChange={handleChange}
              error={!!errors.message}
              helperText={errors.message}
            />

            <Button
              variant="contained"
              sx={{ mt: 2, backgroundColor: "#26a69a" }}
              onClick={handleSubmit}
            >
              Send Message
            </Button>
          </Paper>
        </Grid>

        {/* Side text */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Have any query?
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Whether you have a question about recipes, features, or anything
            else, our team is ready to answer all your questions.
          </Typography>
        </Grid>
      </Grid>

      {/* Success snackbar */}
      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          sx={{ width: "100%" }}
          onClose={() => setSnackOpen(false)}
        >
          Message sent! We’ll get back to you soon.
        </Alert>
      </Snackbar>
    </Box>
  );
}
