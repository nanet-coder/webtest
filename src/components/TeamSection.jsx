import React from "react";
import { Avatar, Typography, Box, Card, CardContent } from "@mui/material";

const team = [
  { name: "Houn", role: "Frontend Developer", image: "https://i.pravatar.cc/150?img=1" },
  { name: "Sokha", role: "Backend Developer", image: "https://i.pravatar.cc/150?img=2" },
  { name: "Dara", role: "UI/UX Designer", image: "https://i.pravatar.cc/150?img=3" },
  { name: "Vanna", role: "Project Manager", image: "https://i.pravatar.cc/150?img=4" },
  { name: "Rith", role: "Mobile Developer", image: "https://i.pravatar.cc/150?img=5" },
];

export default function TeamSection() {
  return (
    <Box
      sx={{
        py: 6,
        px: 2,
        textAlign: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        Meet Our Team
      </Typography>

      {/* Scrollable Box - Centered */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center", // center container
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            scrollBehavior: "smooth",
            px: 2,
            py: 1,
            maxWidth: "1000px", // control total width for centering
            "&::-webkit-scrollbar": {
              height: 8,
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "#1976d2",
              borderRadius: 4,
            },
          }}
        >
          {team.map((member, index) => (
            <Card
              key={index}
              sx={{
                minWidth: 220,
                borderRadius: 3,
                flexShrink: 0,
                p: 2,
                textAlign: "center",
                boxShadow: 3,
                backgroundColor: "white",
                transition: "0.3s",
                "&:hover": {
                  boxShadow: 6,
                  transform: "translateY(-5px)",
                },
              }}
            >
              <Avatar
                src={member.image}
                alt={member.name}
                sx={{
                  width: 100,
                  height: 100,
                  mx: "auto",
                  mb: 2,
                  border: "3px solid #1976d2",
                }}
              />
              <CardContent>
                <Typography variant="h6">{member.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {member.role}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
