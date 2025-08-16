import React, { useState } from "react";
import { Avatar, Box, Button, Divider, TextField, Typography, Chip, Tabs, Tab, Card, Grid } from "@mui/material";

const UserProfile = () => {
  const [tags, setTags] = useState(["Fun", "Fashion", "Videos"]);
  const [tagInput, setTagInput] = useState("");
  const [activeTab, setActiveTab] = useState(0);

  const handleAddTag = () => {
    if (tagInput.trim()) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (index) => {
    setTags(tags.filter((_, i) => i !== index));
  };

  return (
    <Box 
      display="flex" 
      flexDirection={{ xs: "column", md: "row" }} 
      gap={2} 
      p={2} 
      sx={{ width: "97%", maxWidth: "100vw", overflowX: "hidden" }}
    >
      {/* Left Side - Profile Info */}
      <Card sx={{ width: { xs: "90%",sm: "95%", md: 380 }, minWidth: 280, p: 2, borderRadius: 2, boxShadow: 2, flexShrink: 0 }}>
        <Box display="flex" flexDirection="column" alignItems="center">
          <Avatar src="/vk.jpeg" sx={{ width: 70, height: 70 }} />
          <Typography fontWeight="bold" mt={1} fontSize={12}>Virat Kohli</Typography>
          <Typography color="textSecondary" fontSize={10}>Delhi, India</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography fontSize={12} fontWeight="bold">Contact Information</Typography>
        <Box display="grid" gridTemplateColumns="1fr 1fr" gap={1} mt={1}>
          <Typography fontSize={10}>Phone: +91-9500313018</Typography>
          <Typography fontSize={10}>Location: N/A</Typography>
          <Typography fontSize={10}>Gender: Male</Typography>
          <Typography fontSize={10}>Phone: +91-9500313018</Typography>
          <Typography fontSize={10}>Location: N/A</Typography>
          <Typography fontSize={10}>Gender: Male</Typography>
          <Typography fontSize={10}>Phone: +91-9500313018</Typography>
          <Typography fontSize={10}>Location: N/A</Typography>
          <Typography fontSize={10}>Gender: Male</Typography><Typography fontSize={10}>Phone: +91-9500313018</Typography>
          <Typography fontSize={10}>Location: N/A</Typography>
          <Typography fontSize={10}>Gender: Male</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

<Typography fontSize={12} fontWeight="bold">Batches Information</Typography>

<Grid container spacing={1}>
  {[
    "Batch 1: Rajesh Kumar",
    "Batch 2: Karthik Raja",
    "Batch 3: Suresh Kumar",
    "Batch 4: Praveen Kumar",
    "Batch 5: Arjun Dev",
    "Batch 6: Sanjay Rao"
  ].map((text, index) => (
    <Grid item xs={6} key={index}>
      <Typography fontSize={10}>{text}</Typography>
    </Grid>
  ))}
</Grid>


        <Divider sx={{ my: 2 }} />

        <Typography fontSize={12} fontWeight="bold">Student Payment Details</Typography>
        <Typography fontSize={10}>Amount Pending: ₹5,000</Typography>
        <Typography fontSize={10}>Amount Pending: ₹5,000</Typography>
        <Typography fontSize={10}>Amount Pending: ₹5,000</Typography>
        <Typography fontSize={10}>Amount Pending: ₹5,000</Typography>

        <Divider sx={{ my: 2 }} />

        {/* Tags Section */}
        <Box display="flex" flexDirection="column" gap={1} mt={2}>
          <TextField 
            value={tagInput} 
            onChange={(e) => setTagInput(e.target.value)} 
            placeholder="Enter tag" 
            size="small" 
            InputProps={{ style: { fontSize: 10 } }} 
            fullWidth 
          />
          <Button variant="contained" color="primary" onClick={handleAddTag} size="small">
            Add
          </Button>
        </Box>
        <Box display="flex" flexWrap="wrap" gap={1} mt={2}>
          {tags.map((tag, index) => (
            <Chip key={index} label={tag} onDelete={() => handleRemoveTag(index)} sx={{ fontSize: 10 }} />
          ))}
        </Box>
      </Card>

      {/* Right Side - Tabs Section */}
      <Card sx={{ flexGrow: 1, p: 2, borderRadius: 2, boxShadow: 2, minWidth: "283px" }}>
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            borderBottom: 1,
            borderColor: "divider",
            minWidth: "100%",
            overflowX: "auto",
            "& .MuiTabs-flexContainer": { justifyContent: "center" }
          }}
        >
          {["Followup", "Batches", "BatchInfo"].map((tab, index) => (
            <Tab 
              key={index} 
              label={tab} 
              sx={{ fontSize: 10, minWidth: "auto", px: 1, flexGrow: 1, textAlign: "center" }} 
            />
          ))}
        </Tabs>
      </Card>
    </Box>
  );
};

export default UserProfile;
