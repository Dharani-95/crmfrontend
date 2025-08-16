import { useState, forwardRef, useCallback, useEffect, useMemo } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Slide from '@mui/material/Slide';
// import Table from '@mui/material/Table';
// import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
// import TableBody from '@mui/material/TableBody';
import Typography from '@mui/material/Typography';
// import TableContainer from '@mui/material/TableContainer';
// import TablePagination from '@mui/material/TablePagination';
import Grid from '@mui/material/Grid';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import RefreshIcon from '@mui/icons-material/Refresh';
import '../../../components/crm dialog page/crmDialog.css';

import {
  Select,
  // MenuItem,
  TextField,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogActions,
  FormControl,
  DialogContent,
  DialogContentText,
  MenuItem,
  Avatar,
  Tooltip,
  IconButton,
  useMediaQuery,
  OutlinedInput,
  InputAdornment,
  CardActions,
  // FormControlLabel,
  // Checkbox,
  CardContent,CardHeader
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import DataTable from 'src/components/datatable/data-table';

import useApiService from 'src/services/api_services';

import Iconify from 'src/components/iconify';
// import Scrollbar from 'src/components/scrollbar';
import { useSnackbar } from 'src/components/snakbar/SnackbarContext';

// import UserTableRow from 'src/sections/user/user-table-row';
// import UserTableHead from 'src/sections/user/user-table-head';
// import UserTableToolbar from 'src/sections/user/user-table-toolbar';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format, parse } from 'date-fns';
import Label from 'src/components/label';
import { Link } from 'react-router-dom';
import ListView from '../../../components/List-view-component/ListView';
import GradientProgress from '../../../components/progress/gradientProgress';



// import TableNoData from '../table-no-data';
// import TableEmptyRows from '../table-empty-rows';
// import {  applyFilter, getComparator } from '../utils';

// ----------------------------------------------------------------------
const Transition = forwardRef((props, ref) => <Slide direction="left" ref={ref} {...props} />);

export default function BatchesView() {
  const router = useRouter();

  const { showSnackbar } = useSnackbar();

  const { createBatches, getAllBatches, getCourseActive, getUsersByDepartment, getSyllabusByCourse, deleteBatches, getBranches } = useApiService();

  const isSmallScreen = useMediaQuery('(max-width: 650px)');

  const [batches, setBatches] = useState({
    id: 0,
    courseCode: '',
    courseName: '',
    title: '',
    scheduleTime: '',
    startDate: format(new Date(), 'yyyy-MMM-dd'),
    endDate: format(new Date(), 'yyyy-MMM-dd'),
    trainnerId: '',
    trainnerName: '',
    altTrainnerId: '',
    altTrainnerName: '',
    reportingId: '',
    classType: '',
    repotingName: '',
    description: '',
    syllabusId: '',
    status: '',
    branchName: '',
    hallno: '',
    branchCode:''
  });

  const [searchText, setSearchText] = useState('');
  const quickFilterText = searchText.trim();
  const handleSearchTextChange = (event) => {
    setSearchText(event.target.value);
  };
  const smallscreen = useMediaQuery('(min-width: 450px)');
  const [batchesData, setBatchesData] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [load, setLoad] = useState(true);
  const [courseData, setCourseData] = useState([]);
  const [syllabusData, setSyllabusData] = useState([]);
  const [errors, setErrors] = useState({});
  const [assigneData, setAssigeData] = useState([]);
  const [reportingData, setReportingData] = useState([]);
  const [refreshTable, setRefreshTable] = useState(false);
  const [progressLoading, setProgressLoading] = useState(true);
  const [batchDelete, setBatchDelete] = useState([]);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [branchdetails, setBranchDetails] = useState([]);
  const [columnDefs] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      flex: 1,
      maxWidth: 80,
      filter: false,

    },
    {
      id: '',
      field: 'title',
      align: 'center',
      flex: 1.5,
      cellRenderer: (params) =>
        
        <Tooltip
        
        title={
          <Card  sx={{ boxShadow: '0 0 5px 0 rgba(145, 158, 171, 0.5), 0 12px 24px 4px rgba(145, 158, 171, 0.08)' }}>
          <CardContent>
            <Grid sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <Typography variant='h6' sx={{ color: 'text.secondary', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '156px' }}>
                  {params.data.courseName}
                </Typography>
                <Typography sx={{ fontSize: 10 }}>Start: {params.data.startDate} <br /> End: {params.data.endDate}</Typography>
              </div>
              <CardActions sx={{ padding: '0px' }}>
                <Label sx={{ padding: '10px', fontSize: '12px', bgcolor: params.data.classType === 'Offline' ? '#4caf50' : '#2196f3', color: 'white' }}>
                  <span style={{
                    backgroundColor:
                      params.data.classType === 'Offline' ? '#4caf50' : '#2196f3', padding: '5px', borderRadius: '5px', color: 'white'
                  }}> {params.data.classType}</span>
                </Label>
              </CardActions>
            </Grid>
            <CardHeader
              sx={{ padding: '10px' }}
              avatar={
                <Avatar sx={{ bgcolor: 'black' }} aria-label="recipe">
                  {params.data.trainnerName ? params.data.trainnerName.charAt(0).toUpperCase() : "?"}
                </Avatar>
              }
              title={params.data.trainnerName}
              subheader={params.data.scheduleTime}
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
                href={`/student/batches/${params.data.id}`}
                target='_self'
                rel="noreferrer"
                style={{ textDecoration: 'none', color: 'blue', fontSize: '16px', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '270px' }}
              >
                {params.data.title} {/* Highlight the title */}
              </a>
            </Typography>
          </CardContent>
          <CardActions sx={{ justifyContent: 'space-between' }}>
               <Button size="small" sx={{color: params.data.progress<=50 ? 'red' : params.data.progress<=75 ? 'orange' : 'green'}}>
                  {/* <Label></Label> */}
                  {params.data.progress}%
                </Button>
            <Button size="small"
              component={Link}
              to={`/student/batches/${params.data.id}`}
              sx={{ color: '#212B36', transition: 'all 0.3s ease', '&:hover': { color: '#f79520', transform: 'scale(1.05)', backgroundColor: 'transparent' } }}>View more <Iconify icon="ep:arrow-right-bold" width="24" height="24" /></Button>
          </CardActions>
        </Card>
        }>
        <Label sx={{ cursor: 'pointer' }}  onClick={() => { router.push(`/batches/details/${params.data.id}`) }}>
          {params.value}
        </Label>
        </Tooltip>
    },
    {
      id: '',
      field: 'scheduleTime',
      align: 'center',
      flex: 1,
    },

    {
      id: '',
      field: 'trainnerName',
      align: 'center',
      flex: 1,
      cellRenderer: (params) => (
        <Label
          onClick={() => {
            router.push(`/users/info/${params.data.trainnerId}`);
          }}
          sx={{
            margin: '11px',
            '&:hover': {
              color: 'blue',
              cursor: 'pointer',
            },
          }}
        >
          <Avatar sx={{ height: '18px', width: '18px', marginRight: '5px', fontSize: '10px' }}>
            {params.data.trainnerName.charAt(0).toUpperCase()}
          </Avatar>
          {params.value}
        </Label>
      ),
    },
    {
      field: 'studentCount',
      align: 'center',
      flex: 1,
      cellRenderer: (params) =>
        <Label color="secondary"  >
          {params.value}
        </Label>,
      cellStyle: { textAlign: 'center' },
    },
    {
      id: '',
      field: 'syllabusName',
      align: 'center',
      flex: 1,
      cellRenderer: (params) =>
        <Label color="secondary" onClick={() => { router.push(`/master/syllabus/${params.data.syllabusId}`) }}>
          {params.value}
        </Label>,
    },
    {
      id: '',
      field: 'classType',
      align: 'center',
      flex: 1,
      cellRenderer: (params) => <Label
        color={params.value === 'Offline' ? 'info' : params.value === 'Online' ? 'error' : 'success'}
      >
        {params.value}
      </Label>,
    },
    {
      id: 'barcnhName',
      field: 'branchName',
      align: 'center',
      flex: 1,
      cellRenderer: (params) => (
        <Label
          color={params.value === 'chennai' ? 'info' : params.value === 'Closed' ? 'error' : 'success'}
        >
          {params.value}
        </Label>
      )
    },

    {
      id: '',
      field: 'Actions',
      align: 'center',
      flex: 1,
      cellRenderer: (params) => (
        <>
          <Tooltip title="Edit">
            <IconButton
              color="primary"
              // sx={{ backgroundColor: 'whitesmoke' }}
              onClick={() => {
                handleEdit(params.data);
              }}
            >
              <Iconify icon="ic:outline-edit-note" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete">
            <IconButton
              onClick={() => handleDeleteClick(params.data.id)}
            >
              <Iconify icon="material-symbols:delete-outline-rounded" sx={{ color: 'red' }} />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ]);

  const getAllBatchesDetails = useCallback(async () => {
    const response = await getAllBatches();
    setBatchesData(response);
    setProgressLoading(false);
  }, [getAllBatches]);

  const getCourse = useCallback(async () => {
    const response = await getCourseActive();
    const data = response.map((course) => <MenuItem value={course.code}>{course.name}</MenuItem>);
    setCourseData(data);
  }, [getCourseActive]);

  const getSyllabus = useCallback(async (courseCode) => {
    const response = await getSyllabusByCourse(courseCode);
    const data = response.map((syllabus) => <MenuItem value={syllabus.id}>{syllabus.title}</MenuItem>);
    setSyllabusData(data);
  }, [getSyllabusByCourse]);

  const getUsersActive = useCallback(async () => {
    const response = await getUsersByDepartment("TR");
    const data = response.map((user) => (
      <MenuItem sx={{ maxHeight: '300px' }} value={user.uid}>
        {user.userName}
      </MenuItem>
    ));
    setAssigeData(data);
    setReportingData(data);
  }, [getUsersByDepartment]);

  const getBranchData = useCallback(async () => {
    const response = await getBranches();
    const data = response.map((Branch) => <MenuItem value={Branch.branchCode}>{Branch.branchName}</MenuItem>);
    setBranchDetails(data);
  }, [getBranches]);

  useEffect(() => {
    if (load) {
      getCourse();
      getUsersActive();
      getAllBatchesDetails();
      getBranchData();
      setLoad(false);
    }
  }, [load, getAllBatchesDetails, getCourse, getUsersActive, getBranchData]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEdit(false);
    setBatches({
      id: 0,
      courseCode: '',
      courseName: '',
      classType: '',
      title: '',
      scheduleTime: '',
      startDate: format(new Date(), 'yyyy-MMM-dd'),
      endDate: format(new Date(), 'yyyy-MMM-dd'),
      trainnerId: '',
      trainnerName: '',
      altTrainnerId: '',
      altTrainnerName: '',
      reportingId: '',
      repotingName: '',
      description: '',
      syllabusId: '',
      status: '',
      branchName: '',
      hallno: '',
      branchCode: '',
    });
    setErrors('');
  };


  const saveBatches = async () => {
    const response = await createBatches(batches);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getAllBatchesDetails();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

  const updateBatches = async () => {
    const response = await createBatches(batches);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getAllBatchesDetails();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBatches((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    if (name === 'courseCode') {
      getSyllabus(value);
    }
  };
  const handleEdit = async (row) => {
    setEdit(true);
    await getSyllabus(row.courseCode);
    setBatches({
      id: row.id,
      courseCode: row.courseCode,
      courseName: row.courseName,
      classType: row.classType,
      title: row.title,
      scheduleTime: row.scheduleTime,
      startDate: row.startDate,
      endDate: row.endDate,
      trainnerId: row.trainnerId,
      trainnerName: row.trainnerName,
      altTrainnerId: row.altTrainnerId,
      altTrainnerName: row.altTrainnerName,
      reportingId: row.reportingId,
      repotingName: row.repotingName,
      description: row.description,
      syllabusId: row.syllabusId,
      status: row.status,
      branchName: row.branchName,
      branchCode: row.branchCode,
      hallno: row.hallno
    });
    setOpen(true);
  };

  const handleRefresh = () => {
    getAllBatchesDetails();
    setRefreshTable(!refreshTable);
  };


  const defaultColDef = useMemo(
    () => ({
      filter: 'agTextColumnFilter',
    }),
    []
  );

  const validate = () => {
    const error = {};
    if (!batches.title) {
      error.title = 'Name is required';
    }
    if (!batches.scheduleTime) {
      error.scheduleTime = 'duration is required';
    }
    if (!batches.courseCode) {
      error.courseCode = 'course is required';
    }
    if (!batches.trainnerId) {
      error.trainnerId = 'syllabusId is required';
    }
    if (!batches.syllabusId) {
      error.syllabusId = 'syllabusId is required';
    }
    if (!batches.reportingId) {
      error.reportingId = 'reportingId is required';
    }
    if (!batches.altTrainnerId) {
      error.altTrainnerId = 'altTrainnerId is required';
    }
    if (!batches.status) {
      error.status = 'status is required';
    }
    if (!batches.classType) {
      error.classType = 'class is required';
    }
    if (!batches.branchCode) {
      error.branchCode = 'Branch is required';
    }

    setErrors(error);
    return Object.keys(error).length === 0;
  };

  const handleBatchDelete = async () => {
    if (batchDelete !== null) {
      try {
        const response = await deleteBatches(batchDelete);
        if (response.status === 'OK') {
          showSnackbar(response.message, 'success');
          getAllBatchesDetails();
        } else {
          showSnackbar(response.message, 'warning');
        }
      } catch (error) {
        showSnackbar('Failed to delete item', 'error');
      } finally {
        setBatchDelete(null);
        setOpenDeleteDialog(false);
      }
    }
  };
  const handleDeleteClick = (batchNo) => {
    setBatchDelete(batchNo);
    setOpenDeleteDialog(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (validate()) {
      if (edit) {
        updateBatches();
      } else {
        saveBatches();
      }
      handleClose();
    }
  };

  return (
    <Container maxWidth="xxl">
      <Card sx={{ padding: '0 10px 10px 10px', marginBottom: '10px' }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={0}
          padding={2}
        >
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            onClick={() => {
              router.back();
            }}
            sx={{
              color: '#f79520',
              '&:hover': {
                color: 'blue',
                cursor: 'pointer',
              },
            }}
          >
            <KeyboardArrowLeftIcon />
            <Typography variant="h6">Batch</Typography>
          </Stack>

          <div style={{ display: 'flex', gap: 10 }}>

            <Stack spacing={2} direction="row">
              <Button variant="text" onClick={handleRefresh}>
                <RefreshIcon />
              </Button>
            </Stack>

            <OutlinedInput
              value={searchText}
              onChange={handleSearchTextChange}
              placeholder="Search...."
              sx={{ height: 36, display: smallscreen ? '' : 'none' }}
              startAdornment={
                <InputAdornment position="start">
                  <Iconify
                    icon="eva:search-fill"
                    sx={{ color: 'text.disabled', width: 20, height: 20 }}
                  />
                </InputAdornment>
              }
            />

            <Button
              variant="contained"
              color="inherit"
              onClick={handleClickOpen}
              startIcon={<Iconify icon="eva:plus-fill" />}
            >
              New
            </Button>
          </div>

          <Dialog
            onBackdropClick="false"
            open={open}
            onClose={handleClose}
            TransitionComponent={Transition}
            keepMounted
            fullWidth
            maxWidth="md"
            PaperProps={{
              component: 'form',
              onSubmit: handleSubmit,
            }}
          >
            <DialogTitle sx={{ color: '#f79520' }}>
              {edit ? 'Update batches' : 'Create batches'}
            </DialogTitle>
            <DialogContent>
              <Stack spacing={2}>
                <DialogContentText>Manage Batches</DialogContentText>

                <Grid
                  container
                  spacing={1}
                  sx={{ flexDirection: { xs: 'column', md: 'row', lg: 'row' } }}

                >

<div className='manage-batches-format' >
                  <Grid item md={4}>
                    <TextField
                      autoFocus
                      margin="dense"
                      id="name"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="title"
                      value={batches.title}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            style={{ marginRight: '4px' }}
                            icon="carbon:batch-job-step"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div> Batch Name *</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <TextField
                      // required
                      margin="dense"
                      id="duration"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="scheduleTime"
                      value={batches.scheduleTime}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <AccessTimeIcon sx={{ marginRight: '4px' }} />

                          <div> Timming (hr:min) *</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.duration)}
                      helperText={errors.duration}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        sx={{ marginTop: 1, width: 1 }}
                        label="start Date"
                        value={parse(batches.startDate, 'yyyy-MMM-dd', new Date())}
                        onChange={(newValue) => {
                          setBatches((prevState) => ({
                            ...prevState,
                            startDate: format(newValue, 'yyyy-MMM-dd'),
                          }));
                        }}
                        format="yyyy-MMM-dd"
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            error={Boolean(errors.enquiryDate)}
                            helperText={errors.enquiryDate}
                          />
                        )}
                      />
                    </LocalizationProvider>
                  </Grid>
</div>

<div className='manage-batches-format' >
                  <div > 
                    <Grid item xs={12} md={4}>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                      <DatePicker
                        sx={{ marginTop: 1, width: 1 }}
                        label="End Date"
                        value={parse(batches.endDate, 'yyyy-MMM-dd', new Date())}
                        onChange={(newValue) => {
                          setBatches((prevState) => ({
                            ...prevState,
                            endDate: format(newValue, 'yyyy-MMM-dd'),
                          }));
                        }}
                        format="yyyy-MMM-dd"
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            error={Boolean(errors.enquiryDate)}
                            helperText={errors.enquiryDate}
                          />
                        )}
                      />
                    </LocalizationProvider>
                    </Grid>
                  </div> 
                  <div>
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
                        onChange={handleChange}
                        onBlur={handleChange}
                        value={batches.courseCode}
                        error={Boolean(errors.courseCode)}
                        helperText={errors.courseCode}

                      >
                        {courseData}
                      </Select>
                    </FormControl>
                  </Grid>
                  </div>
                  <div>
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
                          <div> Syllabus *</div>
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
                            <div> Syllabus *</div>
                          </Grid>
                        }
                        name="syllabusId"
                        onChange={handleChange}
                        onBlur={handleChange}
                        value={batches.syllabusId}
                        error={Boolean(errors.syllabusId)}
                        helperText={errors.syllabusId}
                      >
                        {syllabusData}
                      </Select>
                    </FormControl>
                  </Grid>
                  </div>
 </div>
 <div  className='manage-batches-format' >
               <div>
                  <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="line-md:person-twotone"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div> Trainer *</div>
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
                        value={
                          batches.trainnerId}
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                              icon="line-md:person-twotone"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div> Trainer *</div>
                          </Grid>
                        }
                        name="trainnerId"
                        onChange={handleChange}
                        onBlur={handleChange}
                        error={Boolean(errors.trainnerId)}
                        helperText={errors.trainnerId}
                      >
                        {assigneData}
                      </Select>
                    </FormControl>
                  </Grid>
               </div>
                  <div>
                    <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="line-md:document-report-twotone"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div> Reporting *</div>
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
                        value={batches.reportingId}
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                              icon="line-md:document-report-twotone"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div> Reporting *</div>
                          </Grid>
                        }
                        name="reportingId"
                        onChange={handleChange}
                        onBlur={handleChange}
                        error={Boolean(errors.reportingId)}
                        helperText={errors.reportingId}
                      >
                        {reportingData}
                      </Select>
                    </FormControl>
                    </Grid>
                  </div>
                  <div>
                     <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="fluent:person-sync-28-filled"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div>Alt.Trainer *</div>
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
                        value={batches.altTrainnerId}
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                              icon="fluent:person-sync-28-filled"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div>Alt.Trainer *</div>
                          </Grid>
                        }
                        name="altTrainnerId"
                        onChange={handleChange}
                        onBlur={handleChange}
                        error={Boolean(errors.altTrainnerId)}
                        helperText={errors.altTrainnerId}
                      >
                        {assigneData}
                      </Select>
                    </FormControl>
                     </Grid>
                  </div>
</div>
<div  className='manage-batches-format' >

                  <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <TextField
                        select
                        SelectProps={{
                          MenuProps: {
                            style: {
                              maxHeight: 280,
                            },
                          },
                        }}
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={batches.classType}
                        error={Boolean(errors.classType)}
                        helperText={errors.classType}
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                              icon="healthicons:i-training-class"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div>Class Type *</div>
                          </Grid>
                        }
                        name="classType"
                        onChange={handleChange}
                      >
                        <MenuItem value="Online">Online</MenuItem>
                        <MenuItem value="Offline">Offline</MenuItem>
                        <MenuItem value="Offline-Weekend">Offline-Weekend</MenuItem>
                        <MenuItem value="Online-Weekend">Online-Weekend</MenuItem>
                        <MenuItem value="N/A">N/A</MenuItem>
                      </TextField>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={4} mt={1}>
                    <FormControl fullWidth>
                      <InputLabel id="demo-simple-select-label">
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="f7:status"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div>Status *</div>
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
                        value={batches.status}
                        label={
                          <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                            <Iconify
                              sx={{ marginRight: '4px' }}
                              icon="f7:status"
                              width="1.2rem"
                              height="1.2rem"
                            />
                            <div>Status *</div>
                          </Grid>
                        }
                        name="status"
                        onChange={handleChange}
                        onBlur={handleChange}
                        error={Boolean(errors.status)}
                        helperText={errors.status}
                      >
                        <MenuItem value="New"> New</MenuItem>
                        <MenuItem value="Active"> Active</MenuItem>
                        <MenuItem value="Closed"> Closed</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item md={4}>
                    <TextField
                      autoFocus
                      margin="dense"
                      id="name"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="hallno"
                      value={batches.hallno}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>

                          <Iconify sx={{ marginRight: '4px' }} icon="bytesize:sign-out" width="32" height="32" />
                          <div>Hall No</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                    />
                  </Grid>
</div>

<div  className='manage-batches-format' >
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
                          <div>Branch</div>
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
                            <div> branch </div>
                          </Grid>
                        }
                        name="branchCode"
                        onChange={handleChange}
                        onBlur={handleChange}
                        error={Boolean(errors.branchCode)}
                        helperText={errors.branchCode}
                        value={batches.branchCode}

                      >
                        {branchdetails}
                      </Select>
                    </FormControl>
                  </Grid>

                  </div>

                </Grid>
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose} color="secondary">
                Cancel
              </Button>
              <Button type="submit" color="primary">
                {edit ? 'Update' : 'Create'}
              </Button>
            </DialogActions>
          </Dialog>
        </Stack>

        <Dialog
          open={openDeleteDialog}
          onClose={() => setOpenDeleteDialog(false)}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">Confirm Deletion</DialogTitle>
          <DialogContent>
            <Typography variant="body1">Are you sure you want to delete this item?</Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
            <Button
              onClick={() => {
                handleBatchDelete();
              }}
              autoFocus
              color="primary"
            >
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {progressLoading ? <GradientProgress /> :
          <>
            {isSmallScreen ? (
              <ListView
                data={batchesData}
                // onRowClick={uid => router.push(`/users/info/${uid}`)}
                page="batchtable"
              />
            ) : (
              <DataTable
                quickFilterText={quickFilterText}
                rowData={batchesData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                refreshTable={refreshTable}
              />)}</>}
      </Card>
    </Container>
  );
}
