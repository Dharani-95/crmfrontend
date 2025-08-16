import { Tooltip, Badge, Box, Typography, Link, IconButton,MenuItem,Select,Chip  } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

const statusOptions = ["Pending", "Completed"];

const getStatusColor = (status) => {
  switch (status) {
    case "Pending":
      return { backgroundColor: "#FFEB3B", color: "#000",border:'none' }; // Yellow
    case "COMPLETED":
      return { backgroundColor: "#4CAF50", color: "#FFF",border:'none' }; // Green
    default:
      return { backgroundColor: "#E0E0E0", color: "#000",border:'none' }; // Gray for unknown status
  }
};
export const remainderColumns = (router,updateStatus) => 
    [
    {
        field: "S.No",
        headerName: "S.No",
        minWidth: 50,
        headerAlign: "center",
        align: "center",
        flex: 0.3,
        renderCell: (params) =>
            params.api.getRowIndexRelativeToVisibleRows(params.id) + 1,
    },
    { field: "remainderDate", headerName: "Remainder Date", flex: 1, minWidth: 120 },
    {
        field: "customerName",
        headerName: "Customer Name",
        flex: 1,
        minWidth: 200,
        renderCell: (params) =>
        (
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "left", gap: 3, height: "100%" }}>
                {/* Badge for priority (modify condition based on priority logic) */}
                <Link
                    component="button"
                    variant="body2"
                    onClick={() => router.push(`/crm/customer/${params.row.cid}`)}
                    sx={{
                        fontSize: "0.875rem",
                        cursor: "pointer",
                        color: 'inherit',
                        textDecoration: "none",
                        "&:hover": { textDecoration: "underline" },
                    }}
                >
                    {params.value}
                </Link>
                <Badge
                    variant="standard"
                    badgeContent={params.row.priority || "Low"} // Assuming priority is in row data
                    color={params.row.priority === "High" ? "error" : "primary"}
                    sx={{
                        mb: 0.5,
                        "& .MuiBadge-badge": {
                            fontSize: "8px", // Smaller font size
                            padding: "4px 6px", // Adjust padding for better fit
                        },
                    }}
                />
            </Box>)

    },
    {
        field: "mobileNumber",
        headerName: "Mobile Number",
        flex: 1,
        minWidth: 120,
        renderCell: (params) => (
            <Box display="flex" alignItems="center">
                <Typography variant="body2" sx={{ mr: 1 }}>
                    {params.value}
                </Typography>
                {/* Copy button */}
                <Tooltip title="Copy">
                    <IconButton
                        size="small"
                        onClick={() => navigator.clipboard.writeText(params.value)}
                    >
                        <ContentCopyIcon fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Box>
        ),
    },

    {
        field: "description",
        headerName: "Description",
        flex: 2,
        minWidth: 250,
        renderCell: (params) => (
            <Tooltip title={params.value || ""} arrow>
                <Typography
                    variant="body2"
                    noWrap
                    sx={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                >
                    {params.value}
                </Typography>
            </Tooltip>
        ),
    },
    {
        field: "updateDate",
        headerName: "Update Date",
        flex: 1.5,
        minWidth: 200,
        headerAlign: "center",
        align: "center",
    },
    {
        field: "status",
        headerName: "Status",
        flex: 1.5,
        minWidth: 200,
        headerAlign: "center",
        align: "center",
        editable: true,
        renderCell: (params) => (
          <Chip 
          size="small"
          variant="outlined"
            label={params.value} 
            sx={getStatusColor(params.value)} 
          />
        ),
        renderEditCell: (params) => {
          const { id, value, api, field } = params;
          console.log('2',params.value)
          const handleChange = (event) => {
            const newValue = event.target.value;
            api.setEditCellValue({ id, field, value: newValue });
            updateStatus(params.row.id,newValue)
          };
    
          return (
            <Select
              value={value}
              onChange={(e)=>handleChange(e)}
              fullWidth
              size="small"
              sx={{ backgroundColor: "#fff" }} // Ensure dropdown is visible
            >
              {statusOptions.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          );
        },
      }
];
