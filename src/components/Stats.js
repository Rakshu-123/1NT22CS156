import React, { useEffect, useState } from "react";
import { Typography, Box } from "@mui/material";

export default function Stats() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("urls")) || [];
    setCount(data.length);
  }, []);

  return (
    <Box mb={2}>
      <Typography variant="h6">
        Total Shortened URLs: {count}
      </Typography>
    </Box>
  );
}
