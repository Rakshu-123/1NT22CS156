import React, { useEffect, useState } from "react";
import { List, ListItem, ListItemText, IconButton } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

export default function UrlList() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("urls")) || [];
    setUrls(data);
  }, []);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <List>
      {urls.map(({ originalUrl, shortUrl }, i) => (
        <ListItem key={i} divider>
          <ListItemText
            primary={`🔗 ${shortUrl}`}
            secondary={`Original: ${originalUrl}`}
          />
          <IconButton onClick={() => copyToClipboard(shortUrl)}>
            <ContentCopyIcon />
          </IconButton>
        </ListItem>
      ))}
    </List>
  );
}
