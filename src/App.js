import React from "react";
import { Container, Typography, Box } from "@mui/material";
import ShortenForm from "./components/ShortenForm";
import UrlList from "./components/UrlList";
import Stats from "./components/Stats";

export default function App() {
  return (
    <Container maxWidth="md">
      <Box my={4}>
        <Typography variant="h3" gutterBottom>
          URL Shortener
        </Typography>
        <ShortenForm />
        <Stats />
        <UrlList />
      </Box>
    </Container>
  );
}
