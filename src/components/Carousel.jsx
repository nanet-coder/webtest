import React from "react";
import Slider from "react-slick";
import { Box, Typography, Button, IconButton } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Custom arrows
const NextArrow = ({ onClick }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: "absolute",
      top: "50%",
      right: 20,
      transform: "translateY(-50%)",
      zIndex: 10,
      color: "white",
      backgroundColor: "rgba(0,0,0,0.4)",
      "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
    }}
  >
    <ArrowForwardIosIcon />
  </IconButton>
);

const PrevArrow = ({ onClick }) => (
  <IconButton
    onClick={onClick}
    sx={{
      position: "absolute",
      top: "50%",
      left: 20,
      transform: "translateY(-50%)",
      zIndex: 10,
      color: "white",
      backgroundColor: "rgba(0,0,0,0.4)",
      "&:hover": { backgroundColor: "rgba(0,0,0,0.6)" },
    }}
  >
    <ArrowBackIosIcon />
  </IconButton>
);

const Carousel = ({ items }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };

  return (
    <Slider {...settings}>
      {items.map((item, index) => (
        <Box
          key={index}
          sx={{
            position: "relative",
            width: "100%", // full width
            height: { xs: 200, sm: 300, md: 400 }, // responsive height
            borderRadius: 0,
            overflow: "hidden",
            backgroundImage: `url(${item.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}
          <Box
            sx={{
              position: "absolute",
              bottom: 20,
              left: 20,
              backgroundColor: "rgba(0,0,0,0.5)",
              padding: { xs: 1, sm: 2 },
              borderRadius: 2,
              maxWidth: { xs: "80%", sm: "50%" },
            }}
          >
            <Typography variant="h6" color="white" gutterBottom sx={{ fontSize: { xs: 14, sm: 18, md: 20 } }}>
              {item.title}
            </Typography>
            <Typography variant="body2" color="white" gutterBottom sx={{ fontSize: { xs: 12, sm: 14 } }}>
              {item.description}
            </Typography>
            <Button size="small" variant="contained" color="primary">
              Order Now
            </Button>
          </Box>
        </Box>
      ))}
    </Slider>
  );
};

export default Carousel;
