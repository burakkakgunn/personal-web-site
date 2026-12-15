import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const actionButtonSx = {
  backgroundColor: "transparent",
  color: "#0762f9",
  marginBottom: 0,
  padding: "6px 10px",
  fontSize: "0.8rem",
  fontWeight: 600,
  "&:hover": {
    backgroundColor: "rgba(7, 98, 249, 0.08)",
    color: "#0762f9",
  },
};

export default function MediaCard({ item, onReadMore }) {
  const [copied, setCopied] = React.useState(false);

  if (!item) return null;

  const isArticle = item.type === "article";

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: item.desc,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // Ignore clipboard permission failures gracefully
      }
    }
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 2,
        boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
        },
      }}
    >
      <div>
        <CardMedia
          component="img"
          sx={{ height: 160, objectFit: "cover" }}
          image={item.image || "images/portfolio/blog-ddd.svg"}
          alt={item.title}
        />
        <CardContent sx={{ paddingBottom: 1 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              marginBottom: 1,
              flexWrap: "wrap",
            }}
          >
            <Chip
              label={isArticle ? "Blog & Experience" : "Project"}
              size="small"
              sx={{
                height: 22,
                fontSize: "0.7rem",
                fontWeight: 700,
                backgroundColor: isArticle ? "#e8f0fe" : "#e6f4ea",
                color: isArticle ? "#0762f9" : "#137333",
              }}
            />
            {(item.readTime || item.date) && (
              <Typography
                variant="caption"
                sx={{ color: "#6e7881", fontWeight: 500 }}
              >
                {[item.date, item.readTime].filter(Boolean).join(" · ")}
              </Typography>
            )}
          </Box>

          {item.category && (
            <Typography
              variant="overline"
              sx={{
                color: "#0762f9",
                fontWeight: 700,
                letterSpacing: "0.08em",
                display: "block",
                lineHeight: 1.4,
                marginBottom: 0.5,
              }}
            >
              {item.category}
            </Typography>
          )}

          <Typography
            gutterBottom
            variant="h6"
            component="div"
            sx={{
              fontSize: "1.05rem",
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#222",
            }}
          >
            {item.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.55 }}
          >
            {item.desc}
          </Typography>
        </CardContent>
      </div>

      <CardActions sx={{ padding: "8px 16px 14px" }}>
        <Button size="small" sx={actionButtonSx} onClick={handleShare}>
          {copied ? "Link Copied" : "Share"}
        </Button>
        <Button
          size="small"
          sx={actionButtonSx}
          onClick={() => onReadMore && onReadMore(item)}
        >
          {isArticle ? "Read More" : "Learn More"}
        </Button>
      </CardActions>
    </Card>
  );
}
