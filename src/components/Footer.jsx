import React from "react";
import { Box, Typography, IconButton, Grid, Link } from "@mui/material";
import { Facebook, Instagram, Twitter, GitHub, LinkedIn } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#0d47a1",
        color: "white",
        py: 6,
        px: { xs: 3, md: 10 },
        mt: 8,
      }}
    >
      <Grid container spacing={4}>
        {/* Company Info */}
        <Grid item xs={12} md={4}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            MyWebsite
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            We’re a creative team of developers passionate about modern web
            design and building meaningful digital experiences.
          </Typography>
        </Grid>

        {/* Quick Links */}
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Quick Links
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link href="/" color="inherit" underline="hover">
              Home
            </Link>
            <Link href="/about" color="inherit" underline="hover">
              About
            </Link>
            <Link href="/contact" color="inherit" underline="hover">
              Contact
            </Link>
            <Link href="/team" color="inherit" underline="hover">
              Team
            </Link>
          </Box>
        </Grid>

        {/* Contact & Social Media */}
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Connect with Us
          </Typography>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📍 Phnom Penh, Cambodia
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              📧 contact@mywebsite.com
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              ☎️ +855 96 123 4567
            </Typography>

            {/* Social Media Icons */}
            <Box>
              <IconButton color="inherit" href="https://facebook.com">
                <Facebook />
              </IconButton>
              <IconButton color="inherit" href="https://instagram.com">
                <Instagram />
              </IconButton>
              <IconButton color="inherit" href="https://twitter.com">
                <Twitter />
              </IconButton>
              <IconButton color="inherit" href="https://github.com">
                <GitHub />
              </IconButton>
              <IconButton color="inherit" href="https://linkedin.com">
                <LinkedIn />
              </IconButton>
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom Text */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.2)",
          textAlign: "center",
          mt: 5,
          pt: 3,
          opacity: 0.8,
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} MyWebsite. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
}
