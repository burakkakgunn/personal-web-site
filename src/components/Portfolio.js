import React, { Component } from "react";
import Fade from "react-awesome-reveal";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "./Card";
import { trackEvent } from "../utils/analytics";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "article", label: "Blog & Experiences" },
  { key: "project", label: "Projects" },
];

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeFilter: "all",
      selectedItem: null,
    };

    this.handleFilterChange = this.handleFilterChange.bind(this);
    this.handleOpenItem = this.handleOpenItem.bind(this);
    this.handleCloseItem = this.handleCloseItem.bind(this);
  }

  handleFilterChange(filterKey) {
    this.setState({ activeFilter: filterKey });
  }

  handleOpenItem(item) {
    this.setState({ selectedItem: item });
    trackEvent("view_portfolio_item", {
      item_title: item.title,
      item_type: item.type || "project",
      item_category: item.category || "",
    });
  }

  handleCloseItem() {
    this.setState({ selectedItem: null });
  }

  render() {
    if (!this.props.data) return null;

    const allItems =
      this.props.data.items ||
      this.props.data.posts ||
      this.props.data.projects ||
      [];

    if (!Array.isArray(allItems) || allItems.length === 0) return null;

    const { activeFilter, selectedItem } = this.state;

    const visibleItems =
      activeFilter === "all"
        ? allItems
        : allItems.filter((item) => (item.type || "project") === activeFilter);

    const selectedTags = selectedItem
      ? selectedItem.tags || selectedItem.technologies || []
      : [];

    const selectedParagraphs = selectedItem
      ? Array.isArray(selectedItem.content) && selectedItem.content.length > 0
        ? selectedItem.content
        : [selectedItem.details || selectedItem.desc].filter(Boolean)
      : [];

    return (
      <section id="portfolio">
        <Fade left duration={1000} distance="40px">
          <div className="row">
            <div className="twelve columns collapsed">
              <h1>Blog, Experiences &amp; Works</h1>
              <Typography
                variant="body1"
                sx={{
                  textAlign: "center",
                  color: "#555",
                  fontSize: { xs: "13.5px", md: "15px" },
                  maxWidth: 640,
                  margin: { xs: "-12px auto 20px", md: "-24px auto 28px" },
                  lineHeight: 1.6,
                }}
              >
                Notes from my software engineering journey, technical topics, and
                projects.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  flexWrap: "wrap",
                  gap: 1,
                  marginBottom: { xs: 2.5, md: 4 },
                }}
              >
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter.key;
                  return (
                    <Button
                      key={filter.key}
                      onClick={() => this.handleFilterChange(filter.key)}
                      variant={isActive ? "contained" : "outlined"}
                      size="small"
                      sx={{
                        borderRadius: "20px",
                        padding: { xs: "4px 12px", md: "6px 18px" },
                        marginBottom: 0,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: { xs: "12.5px", md: "13.5px" },
                        backgroundColor: isActive ? "#0762f9" : "#fff",
                        color: isActive ? "#fff" : "#313131",
                        borderColor: isActive ? "#0762f9" : "#d0d7de",
                        "&:hover": {
                          backgroundColor: isActive ? "#054ec7" : "#f0f4ff",
                          color: isActive ? "#fff" : "#0762f9",
                          borderColor: "#0762f9",
                        },
                      }}
                    >
                      {filter.label}
                    </Button>
                  );
                })}
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(3, 1fr)",
                  },
                  gap: { xs: 2, md: 3 },
                }}
              >
                {visibleItems.map((item, index) => (
                  <Card
                    key={`${item.title}-${index}`}
                    item={item}
                    onReadMore={this.handleOpenItem}
                  />
                ))}
              </Box>
            </div>
          </div>
        </Fade>

        <Dialog
          open={Boolean(selectedItem)}
          onClose={this.handleCloseItem}
          maxWidth="sm"
          fullWidth
          aria-labelledby="topic-dialog-title"
        >
          {selectedItem && (
            <>
              {selectedItem.image && (
                <Box
                  component="img"
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  sx={{
                    width: "100%",
                    height: { xs: 140, sm: 190 },
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
              <DialogTitle
                id="topic-dialog-title"
                sx={{ paddingBottom: 1.5, paddingTop: 2.5 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    flexWrap: "wrap",
                    marginBottom: 1,
                  }}
                >
                  <Chip
                    label={
                      selectedItem.type === "article"
                        ? "Blog & Experience"
                        : "Project"
                    }
                    size="small"
                    sx={{
                      height: 22,
                      fontSize: "11px",
                      fontWeight: 700,
                      backgroundColor:
                        selectedItem.type === "article" ? "#e8f0fe" : "#e6f4ea",
                      color:
                        selectedItem.type === "article" ? "#0762f9" : "#137333",
                    }}
                  />
                  {selectedItem.category && (
                    <Typography
                      variant="overline"
                      sx={{
                        color: "#0762f9",
                        fontWeight: 700,
                        fontSize: "11px",
                        letterSpacing: "0.08em",
                        lineHeight: 1.4,
                      }}
                    >
                      {selectedItem.category}
                    </Typography>
                  )}
                  {(selectedItem.date || selectedItem.readTime) && (
                    <Typography
                      variant="caption"
                      sx={{
                        color: "#6e7881",
                        marginLeft: "auto",
                        fontSize: "12px",
                      }}
                    >
                      {[selectedItem.date, selectedItem.readTime]
                        .filter(Boolean)
                        .join(" · ")}
                    </Typography>
                  )}
                </Box>

                <Typography
                  variant="h6"
                  component="span"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "17px", md: "19px" },
                    color: "#1a1a1a",
                    lineHeight: 1.35,
                  }}
                >
                  {selectedItem.title}
                </Typography>
              </DialogTitle>

              <DialogContent dividers>
                {selectedParagraphs.map((paragraph, idx) => (
                  <Typography
                    key={idx}
                    variant="body1"
                    sx={{
                      color: "#333",
                      fontSize: "14.5px",
                      lineHeight: 1.75,
                      marginBottom:
                        idx < selectedParagraphs.length - 1 ? 2 : 2.5,
                    }}
                  >
                    {paragraph}
                  </Typography>
                ))}

                {selectedTags.length > 0 && (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedTags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          fontSize: "12px",
                          backgroundColor: "#f0f4ff",
                          color: "#0762f9",
                          fontWeight: 600,
                        }}
                      />
                    ))}
                  </Box>
                )}
              </DialogContent>

              <DialogActions sx={{ padding: "14px 24px", gap: 1 }}>
                {selectedItem.url && (
                  <Button
                    component="a"
                    href={selectedItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      backgroundColor: "transparent",
                      color: "#0762f9",
                      marginBottom: 0,
                      fontWeight: 600,
                      fontSize: "13px",
                      "&:hover": {
                        backgroundColor: "rgba(7, 98, 249, 0.08)",
                        color: "#0762f9",
                      },
                    }}
                  >
                    More on LinkedIn
                  </Button>
                )}
                <Button
                  onClick={this.handleCloseItem}
                  variant="contained"
                  sx={{
                    backgroundColor: "#0762f9",
                    color: "#fff",
                    marginBottom: 0,
                    fontWeight: 600,
                    fontSize: "13px",
                    "&:hover": {
                      backgroundColor: "#054ec7",
                      color: "#fff",
                    },
                  }}
                >
                  Close
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </section>
    );
  }
}

export default Portfolio;
