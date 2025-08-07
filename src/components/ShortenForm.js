import React, { useState } from "react";
import { TextField, Button, Box } from "@mui/material";
import { shortenUrl } from "../utils/shortenerApi";

import { logEvent } from "../utils/logger";

export default function ShortenForm() {
  const [originalUrl, setOriginalUrl] = useState("");

  const handleSubmit = async () => {
    if (!originalUrl) return;

    try {
      const shortUrl = await shortenUrl(originalUrl);
      logEvent("Shorten URL", { originalUrl, shortUrl });
      const data = JSON.parse(localStorage.getItem("urls")) || [];
      data.push({ originalUrl, shortUrl });
      localStorage.setItem("urls", JSON.stringify(data));
      setOriginalUrl("");
    } catch (err) {
      alert("Error shortening URL.");
    }
  };

  return (
    <Box display="flex" gap={2} mb={2}>
      <TextField
        label="Enter URL"
        fullWidth
        value={originalUrl}
        onChange={(e) => setOriginalUrl(e.target.value)}
      />
      <Button variant="contained" onClick={handleSubmit}>
        Shorten
      </Button>
    </Box>
  );
}
