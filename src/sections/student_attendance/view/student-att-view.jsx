import Container from '@mui/material/Container';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import useApiService from 'src/services/api_services';
import {
  Card,
  TextField,
  useMediaQuery,
  CircularProgress,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Grid,
  Tooltip,
} from '@mui/material';

import Iconify from '../../../components/iconify';
import ListView from '../../../components/List-view-component/ListView';
import Label from '../../../components/label';


export default function StudentAttendance() {
  const auth = useSelector((state) => state.auth);
  const { getBatchesByTrainner, getBranches } = useApiService();
  const [trainnerBatch, setTrainnerBatch] = useState([]);
  const [branch, setBranch] = useState([]);
  const [load, setLoad] = useState(true);
  const [value, setValue] = useState(0); // Tab index state
  const [searchQuery, setSearchQuery] = useState(''); // Search query state
  const isSmallScreen = useMediaQuery('(max-width: 700px)');
  const [selectedBranch, setSelectedBranch] = useState('CHN');
  const [selectedStatus, setSelectedStatus] = useState('Active');
  const [filterBatch, setFilterBatch] = useState([]);

  // Fetch batches when component mounts or reloads
  const getBatches = useCallback(async (branchCode, status) => {
    setSearchQuery("");
    const response = await getBatchesByTrainner(auth.user.uid, branchCode, status);
    setTrainnerBatch(response);
    setFilterBatch(response);
    setLoad(false); // Stop loading when data is fetched
  }, [getBatchesByTrainner, auth]);

  const getBranchData = useCallback(async () => {
    const res = await getBranches();
    setBranch(res);
  }, [getBranches]);

  useEffect(() => {
    if (load) {
      getBranchData();
      getBatches(selectedBranch, selectedStatus);
    }
  }, [load, getBatches, getBranchData, selectedBranch, selectedStatus]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    if (newValue === 0) {
      setSelectedStatus('Active');
    } else if (newValue === 1) {
      setSelectedStatus('New');
    } else if (newValue === 2) {
      setSelectedStatus('Closed');
    } else {
      setSelectedStatus('Active');
    }
    getBatches(selectedBranch, selectedStatus); // Fetch batches based on the new tab value
  };

  // Search handler
  const handleSearchChange = async(event) => {
    const keyword = event.target.value.toLowerCase();
    setSearchQuery(keyword);
    if (keyword.length > 0) {
      setFilterBatch(trainnerBatch.filter(
        (batch) =>
          batch.title.toLowerCase().includes(keyword) ||
          batch.courseName.toLowerCase().includes(keyword) ||
          batch.trainnerName.toLowerCase().includes(keyword) ||
          batch.scheduleTime.toLowerCase().includes(keyword)
      ))
    } else {
      setFilterBatch(trainnerBatch);
    }
  };


  // Filter batches by tab and search query

  // Function to highlight search matches
  const highlightText = (text) => {
    if (!searchQuery) return text;

    const regex = new RegExp(`(${searchQuery})`, 'gi');
    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchQuery ? (
        <span key={index} style={{ backgroundColor: '#c2a4e8', fontWeight: 'bold' }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const getRandomColor = () => {
    const colors = ["red", "blue", "MediumSeaGreen", "purple", "orange", "teal", "violet", "tomato", "aqua", "black", "chartreuse", "Chocolate", "darkCyan", "darkGrey", "DeepPink", "Gold"];
    return colors[Math.floor(Math.random() * colors.length)];
  };


  return (
    <div>
      <Container maxWidth="xxl">
        <Typography variant="h6" sx={{ mb: 0, color: '#f79520' }}>
          Batches
        </Typography>

        <Box
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            marginLeft: 1,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexDirection: { xs: "column", sm: "row", md: "row" }
          }}
        >
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="OnGoing" />
            <Tab label="Upcoming" />
            <Tab label="Completed" />
          </Tabs>

          {/* Search Input aligned to the right */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Box >
              <TextField
                label={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Iconify icon="line-md:person-search-twotone" width="30" height="30" />
                    <span>Search Batches</span>
                  </div>
                }
                variant="outlined"
                size='small'
                onChange={handleSearchChange}
                value={searchQuery}
                sx={{
                  width: {
                    xs: '200px',
                    sm: '280px',
                    md: '400px',
                    lg: '500px',
                  },
                }}
              />
            </Box>
            <FormControl sx={{ m: 1, minWidth: 135 }} size="small">
              <InputLabel id="demo-select-small-label">
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Iconify icon="fluent:building-bank-toolbox-20-regular" width="20" height="20" />
                  Branch
                </Box>
              </InputLabel>
              <Select
                labelId="branch-select-label"
                id="branch-select"
                value={selectedBranch}
                onChange={(e) => {
                  setSelectedBranch(e.target.value)
                  getBatches(e.target.value, selectedStatus);
                }}
                label="Branch"
              >
                {branch.length > 0 ? (
                  branch.map((item) => (
                    <MenuItem key={item.branchCode} value={item.branchCode}>
                      {item.branchName}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No Branches Available</MenuItem>
                )}
              </Select>
            </FormControl>
          </div>
        </Box>

        {/* Display branches and batches in a table */}
        {isSmallScreen ? (
          <ListView data={trainnerBatch} page="Student-att-view" />
        ) : (
          <div>
            <Card
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-evenly',
                gap: '10px',
                borderRadius: '10px',
                padding: '10px',
                height: 'auto',
              }}
            >
              {filterBatch.length > 0 && !load ? filterBatch.map((bat, idx) => (
                <Card sx={{ width: 275, boxShadow: '0 0 5px 0 rgba(145, 158, 171, 0.5), 0 12px 24px 4px rgba(145, 158, 171, 0.08)' }}>
                  <CardContent>
                    <Grid sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <div>
                        <Typography variant='h6' sx={{ color: 'text.secondary', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '156px' }}>
                          {highlightText(bat.courseName)}
                        </Typography>
                        <Typography sx={{ fontSize: 10 }}>Start: {bat.startDate} <br /> End: {bat.endDate}</Typography>
                      </div>
                      <CardActions sx={{ padding: '0px' }}>
                        <Tooltip title="mode - student count">
                          <Label sx={{ padding: '10px', fontSize: '12px', bgcolor: bat.classType === 'Offline' ? '#4caf50' : '#2196f3', color: 'white' }}>
                            <span style={{
                              backgroundColor:
                                bat.classType === 'Offline' ? '#4caf50' : '#2196f3', padding: '5px', borderRadius: '5px', color: 'white'
                            }}> {bat.classType}-({bat.studentCount})</span>
                          </Label>
                        </Tooltip>
                      </CardActions>
                    </Grid>
                    <CardHeader
                      sx={{ padding: '10px' }}
                      avatar={
                        <Avatar sx={{ bgcolor: getRandomColor() }} aria-label="recipe">
                          {bat.trainnerName ? bat.trainnerName.charAt(0).toUpperCase() : "?"}
                        </Avatar>
                      }
                      title={bat.trainnerName}
                      subheader={bat.scheduleTime}
                      titleTypographyProps={{
                        sx: {
                          display: 'block',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '270px',
                          fontWeight: 700,
                          fontSize: '15px'
                        }
                      }}
                    />
                    <Typography variant="h5" component="div">
                      <a
                        href={`/student/batches/${bat.id}`}
                        target='_self'
                        rel="noreferrer"
                        style={{ textDecoration: 'none', color: 'blue', fontSize: '16px', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '270px' }}
                      >
                        {highlightText(bat.title)} {/* Highlight the title */}
                      </a>
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between' }}>
                    <Button size="small" sx={{ color: bat.progress <= 50 ? 'red' : bat.progress <= 75 ? 'orange' : 'green' }}>
                      {/* <Label></Label> */}
                      {bat.progress}%
                    </Button>
                    <Button size="small"
                      component={Link}
                      to={`/student/batches/${bat.id}`}
                      sx={{ color: '#212B36', transition: 'all 0.3s ease', '&:hover': { color: '#f79520', transform: 'scale(1.05)', backgroundColor: 'transparent' } }}>View Batch <Iconify icon="ep:arrow-right-bold" width="24" height="24" /></Button>
                  </CardActions>
                </Card>
              )) : <CircularProgress />}
            </Card>
          </div>
        )}
      </Container>
    </div>
  );
}
