import { Box, Typography, Button, Rating } from "@mui/material";

export default function WomenClothes({ image, title, price, rate, onOrder }) {
  return (
    <Box
      sx={{
        width: 200,             // fixed width for carousel
        minWidth: 200,
        backgroundColor: "#fff",
        borderRadius: 2,
        boxShadow: 2,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 2,
        gap: 1,
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 4 }}
      />
      <Typography variant="subtitle1" fontWeight="bold" textAlign="center">
        {title}
      </Typography>
      <Typography color="primary" fontWeight="bold">
        ${price}
      </Typography>
      <Rating value={rate} readOnly size="small" />
      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 1 }}
        onClick={onOrder}
      >
        Add to Order
      </Button>
    </Box>
  );
}
