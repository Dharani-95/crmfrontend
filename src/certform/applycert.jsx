import { Grid, TextField, Box, Button, Typography,MenuItem,Select,InputLabel,FormControl} from "@mui/material";
import { DateField, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import React, { useCallback, useEffect, useState } from "react";
import useApiService from 'src/services/api_services';
import { useRouter } from 'src/routes/hooks';
import { useSnackbar } from '../components/snakbar';
import loginimage from "../assets/LOGIN TO TECHNOEDGE CERNTER.png";
import Iconify from "../components/iconify";

export default function ApplyCertificate() {
  const router = useRouter();
  const { applycertificate,getCourseActive } = useApiService();
  const { showSnackbar } = useSnackbar();
  const [courseData, setCourseData] = useState([]);
  const [load,setLoad]=useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    fatherName: "",
    courseCode: "",
    courseName: "",
    profile: "",
    recipt: "",
    startDate: dayjs(),
    endDate: dayjs(),
    batchTimings: "",
    projectTitle: "",
    gitUrl: "",
    projectUrl: "",
    status: 'APPLY',
  });

  const [profileName, setProfileName] = useState("No file chosen");
  const [receiptName, setReceiptName] = useState("No file chosen");
  const [errors, setErrors] = useState({});

  const handleInputChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const getCourse = useCallback(async () => {
    const response = await getCourseActive();
    const data = response.map((course) => <MenuItem value={course.code}>{course.name}</MenuItem>);
    setCourseData(data);
    setLoad(false);
  }, [getCourseActive]);

   useEffect(() => {
    if(load){
      getCourse();
    }
}, [load,getCourse]);

  const handleProfileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileName(file.name);
    }
  };

  const handleReceiptChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setReceiptName(file.name);
    }
  };
 

  const handleSubmit = () => {
    const validationErrors = {};

    // Check for missing required fields
    if (!formData.name) validationErrors.name = "Name is required";
    if (!formData.mobileNumber) validationErrors.mobileNumber = "Mobile Number is required";
    if (!formData.fatherName) validationErrors.fatherName = "Father Name is required";
    if (!formData.projectTitle) validationErrors.projectTitle = "Project Title is required";
    if (!formData.gitUrl) validationErrors.gitUrl = "Git URL is required";
    if (!formData.projectUrl) validationErrors.projectUrl = "Project URL is required";
    if (!formData.status) validationErrors.status = "Status is required";
    if (!formData.startDate) validationErrors.startDate = "Start Date is required";
    if (!formData.endDate) validationErrors.endDate = "End Date is required";
    if (!profileName || profileName === "No file chosen") validationErrors.profile = "Profile photo is required";
    if (!receiptName || receiptName === "No file chosen") validationErrors.receipt = "Receipt is required";

    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      saveCertificate();
    } else {
      console.log("Form submission failed, validation errors:", validationErrors);
    }
  };

  const saveCertificate = async () => {
    try {
      const response = await applycertificate(formData);
      if (response.status === 'OK') {
        showSnackbar(response.message, 'success');
        router.push('/login')
      } else {
        showSnackbar(response.message, 'warning');
      }
    } catch (error) {
      showSnackbar("An error occurred while submitting the form.", 'error');
    }
  };

  return (
    <Box sx={{ mt: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Company Logo */}
      <Box sx={{ mb: 5, display: "flex", justifyContent: "center", width: "100%" }}>
        <img src={loginimage} alt="Company Logo" style={{ width: "150px", height: "auto" }} />
      </Box>

      <Typography
        variant="h4"
        sx={{
          mb: 3,
          fontWeight: "bold",
          fontSize: { xs: "20px", sm: "h6", md: "h3" },
          textAlign: "center",
        }}
      >
        APPLY CERTIFICATE
      </Typography>

      {/* Form Fields */}
      <Box sx={{ width: "100%", maxWidth: "900px" }}>
        <Grid container spacing={2}>
          {/* Row 1 */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.name}
              helperText={errors.name}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Mobile Number"
              name="mobileNumber"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.mobileNumber}
              helperText={errors.mobileNumber}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Father Name"
              name="fatherName"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.fatherName}
              helperText={errors.fatherName}
            />
          </Grid>

          {/* Row 2 */}

          <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="hugeicons:course"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div> Course *</div>
                        </Grid>
                      </InputLabel>
                      <Select
                        MenuProps={{
                          style: {
                            maxHeight: 300,
                          },
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                          
                              icon="hugeicons:course"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div> Course *</div>
                          </Grid>
                        }
                        name="courseCode"
                        onChange={handleInputChange}
                        onBlur={handleInputChange}
                        value={formData.courseCode}
                        error={Boolean(errors.courseCode)}
                        helperText={errors.courseCode}

                      >
                        {courseData}
                      </Select>
                    </FormControl>
                  </Grid>

          {/* Project Fields */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Project Title"
              name="projectTitle"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.projectTitle}
              helperText={errors.projectTitle}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Git URL"
              name="gitUrl"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.gitUrl}
              helperText={errors.gitUrl}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Project URL"
              name="projectUrl"
              fullWidth
              onChange={handleInputChange}
              error={!!errors.projectUrl}
              helperText={errors.projectUrl}
            />
          </Grid>

          {/* Status Field */}
          {/* / */}

          {/* Date Fields */}
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Grid item xs={12} sm={6} md={4}>
              <DateField
                label="Start Date"
                value={formData.startDate}
                onChange={(newValue) => setFormData((prev) => ({ ...prev, startDate: newValue }))}
                fullWidth
                error={!!errors.startDate}
                helperText={errors.startDate}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <DateField
                label="End Date"
                value={formData.endDate}
                onChange={(newValue) => setFormData((prev) => ({ ...prev, endDate: newValue }))}
                fullWidth
                error={!!errors.endDate}
                helperText={errors.endDate}
              />
            </Grid>
          </LocalizationProvider>

          {/* Batch Timing (TimeField) */}
          <Grid item xs={12} sm={6} md={4}>
            <TextField
              label="Batch Time"
              name="batchTimings"
              value={formData.batchTimings}
              fullWidth
              onChange={handleInputChange}
              error={!!errors.batchTimings}
              helperText={errors.batchTimings}
            />
          </Grid>

         
        {/* Receipt Upload - Last Field */}
        <Grid item xs={12} sm={6} md={4}>
            <Box
              sx={{
                border: "1px solid lightgrey",
                padding: '13px',
                textAlign: "center",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              
              }}
            >
              <Typography
                sx={{
                  fontSize: "14px",
                  color: "gray",
                  overflow: "hidden",
                  whiteSpace: "nowrap",
                  textOverflow: "ellipsis",
                  width: "70%",
                }}
              >
                {receiptName || "No file selected"}
              </Typography>

              {/* Corrected File Input and Label Association */}
              <label htmlFor="receipt-upload">
                <input
                  type="file"
                  id="receipt-upload"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleReceiptChange}
                />
                <Button
                  variant="contained"
                  component="span"
                  sx={{ fontSize: "8px", padding: "6px 3px", backgroundColor: "black" }}
                >
                  Add Receipt
                </Button>
              </label>
            </Box>

            {/* Ensure errors object exists before accessing errors.receipt */}
            {errors?.receipt && <Typography color="error" variant="caption">{errors.receipt}</Typography>}
          </Grid>
                  {/* Profile Photo Upload */}
            <Grid item xs={12} sm={6} md={4}>
              <Box
                sx={{
                  border: "1px solid lightgrey",
                  padding: '13px ',
                  textAlign: "center",
                  borderRadius: "5px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: "gray",
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                    textOverflow: "ellipsis",
                    width: "70%",
                  }}
                >
                  {profileName || "No file selected"}
                </Typography>

                {/* Hidden File Input */}
             

                {/* Corrected Label and Button Association */}
                <label htmlFor="profile-upload">
                  <input
                  type="file"
                  id="profile-upload"
                  onChange={handleProfileChange}
                  // inputProps={{ accept: "image/*" }}
                  style={{ display: "none" }}
                />
                  <Button
                    variant="contained"
                    component="span"
                    sx={{ fontSize: "8px", padding: "5px 10px", backgroundColor: "black" }}
                  >
                    Add Profile
                  </Button>
                </label>
              </Box>

              {/* Ensure errors object exists before accessing errors.profile */}
              {errors?.profile && <Typography color="error" variant="caption">{errors.profile}</Typography>}
            </Grid>


        </Grid>

        {/* Submit Button */}
        <Box sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          <Button variant="contained" onClick={handleSubmit} sx={{ backgroundColor: "black" }} >
            Submit
          </Button>
        </Box>

      </Box>
    </Box>
  );
}
