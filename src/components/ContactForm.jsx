import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function ContactForm() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Thank you for contacting us!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: "100%",
          maxWidth: 600,
          p: 4,
          borderRadius: 4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 3,
          backgroundColor: "#fff",
        }}
      >
        <Typography
          variant={isMobile ? "h5" : "h4"}
          sx={{
            fontWeight: "bold",
            color: "#0d47a1",
            textAlign: "center",
          }}
        >
          Contact Us
        </Typography>

        <Typography
          variant="body1"
          sx={{ textAlign: "center", color: "text.secondary", mb: 2 }}
        >
          We’d love to hear from you. Fill in the form below and we’ll get back
          to you soon.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            label="Your Name"
            name="name"
            fullWidth
            required
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            label="Your Email"
            name="email"
            type="email"
            fullWidth
            required
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            label="Message"
            name="message"
            fullWidth
            required
            multiline
            rows={4}
            value={formData.message}
            onChange={handleChange}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#1976d2",
              color: "white",
              py: 1.2,
              fontSize: "1rem",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
          >
            Send Message
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
