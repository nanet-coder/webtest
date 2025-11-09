import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";

export default function About() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f3f4f6 0%, #e3f2fd 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          maxWidth: 1000,
          p: 4,
          borderRadius: 4,
          gap: 4,
          backgroundColor: "white",
        }}
      >
        {/* Image Section */}
        <Box
          component="img"
          src="https://m.media-amazon.com/images/I/51jWb13mXuL._UF350,350_QL80_.jpg"
          alt="Clothing Fashion"
          sx={{
            width: { xs: "100%", md: "45%" },
            height: { xs: 250, md: 400 },
            objectFit: "cover",
            borderRadius: 3,
          }}
        />

        {/* Text Section */}
        <Box
          sx={{
            width: { xs: "100%", md: "50%" },
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: "bold",
              color: "#0d47a1",
              mb: 2,
            }}
          >
            About Our Brand
          </Typography>

          <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
            Welcome to <strong>StyleWave</strong> — where fashion meets comfort.
            We design clothes that bring confidence, creativity, and comfort
            into your daily life. Our mission is to deliver high-quality,
            eco-friendly apparel that makes you look and feel amazing — every
            single day.
          </Typography>

          <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
            From timeless classics to modern trends, our collection is crafted
            with care and inspired by real people. Whether you’re dressing for
            work, a night out, or simply relaxing, we’ve got you covered.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#1976d2",
              borderRadius: 2,
              textTransform: "none",
              px: 4,
              py: 1.2,
              "&:hover": { backgroundColor: "#0d47a1" },
            }}
          >
            Explore Collection
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
