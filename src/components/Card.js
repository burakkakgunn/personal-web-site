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
  padding: "4px 8px",
  fontSize: "12px",
  fontWeight: 600,
  minWidth: "auto",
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
        width: "100%",
        maxWidth: { xs: 340, sm: "100%" },
        margin: "0 auto",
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
          sx={{
            width: "100%",
            height: { xs: 110, sm: 135, md: 150 },
            objectFit: "cover",
            display: "block",
          }}
          image={item.image || "images/portfolio/blog-ddd.svg"}
          alt={item.title}
        />
        <CardContent
          sx={{
            padding: { xs: "12px 14px 4px", md: "16px 16px 8px" },
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              marginBottom: 0.75,
              flexWrap: "wrap",
            }}
          >
            <Chip
              label={isArticle ? "Blog & Experience" : "Project"}
              size="small"
              sx={{
                height: 20,
                fontSize: "10.5px",
                fontWeight: 700,
                backgroundColor: isArticle ? "#e8f0fe" : "#e6f4ea",
                color: isArticle ? "#0762f9" : "#137333",
              }}
            />
            {(item.readTime || item.date) && (
              <Typography
                variant="caption"
                sx={{ color: "#6e7881", fontWeight: 500, fontSize: "11px" }}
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
                fontSize: "10.5px",
                letterSpacing: "0.08em",
                display: "block",
                lineHeight: 1.35,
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
              fontSize: { xs: "14px", md: "15.5px" },
              fontWeight: 700,
              lineHeight: 1.35,
              color: "#222",
              marginBottom: 0.75,
            }}
          >
            {item.title}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontSize: { xs: "12.5px", md: "13px" },
              lineHeight: 1.5,
              display: "-webkit-box",
              WebkitLineClamp: { xs: 2, md: 3 },
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {item.desc}
          </Typography>
        </CardContent>
      </div>

      <CardActions
        sx={{
          padding: { xs: "4px 10px 10px", md: "6px 14px 12px" },
          gap: 0.5,
        }}
      >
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
