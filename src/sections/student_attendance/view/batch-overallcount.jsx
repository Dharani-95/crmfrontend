import DataTable from 'src/components/datatable/data-table';
import { Button, Stack, Tooltip, Typography, IconButton, Card, Grid, TableCell, TableBody, TableHead, DialogTitle, Table, Paper, TableContainer, TableRow, TextField, DialogActions, DialogContent, Dialog } from '@mui/material';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Iconify from 'src/components/iconify';
import { useRouter } from 'src/routes/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import useApiService from 'src/services/api_services';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { Container, useMediaQuery } from '@mui/system';
import { format, parse } from 'date-fns';
import './over-all-attendance-style.css';
import Label from 'src/components/label';
import CollapsibleTable from '../../../components/studentListView/listView';
import ListView from '../../../components/List-view-component/ListView';
import { useSnackbar } from '../../../components/snakbar';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BatchOverallCount() {
  const [value, setValue] = useState(0);
  const isMobile = useMediaQuery('(min-width: 600px)');
  const { showSnackbar } = useSnackbar();
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const router = useRouter();
  const { id } = useParams();
  const { getBatchAttendanceReportInfo, getAllStudentReport, createValidation, getValidation, getBatchMockCom, createMockValidation } = useApiService();
  const [batchAttendanceReport, setBatchAttendanceReport] = useState([]);
  const [studentReportData, setStudentReportData] = useState({
    batchInfo: {},
    attInfo: [],
  });
  const [validationReport, setValidationReport] = useState({
    batchId: id,
    validationDate: format(new Date(), 'dd/MM/yyyy'),
    totalMarks: 30,
    validationMarks: [],
  });

  const [mockComReport, setMockComReport] = useState({
    batchId: id,
    validationDate: format(new Date(), 'dd/MM/yyyy'),
    totalMarks: 30,
    validationMarks: [],
  });
  const [validationData, setValidationData] = useState([]);
  const [mockComData, setMockComData] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);  // Dialog open state
  const [isDialogmockOpen, setIsDialogmockOpen] = useState(false);  // Dialog open state
  // const [totalMarks, setTotalMarks] = useState("");
  const [load, setLoad] = useState(true);

  const [columnDefsTab1] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      headerName: 'S.No',
      flex: 1,
      maxWidth: 80,
      filter: false,
      cellStyle: { textAlign: 'center' },
    },
    {
      id: '',
      field: 'attDate',
      headerName: 'Date',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => (
        <Label
          onClick={() =>
            router.push(`/student/batches/${params.data.batchId}/${params.data.attDate}`)
          }
          color="secondary"
          sx={{ cursor: 'pointer' }}
        >
          {params.value}
        </Label>
      ),
    },
    {
      id: '',
      field: 'topic',
      flex: 1,
      headerName: 'Topic',
      cellRenderer: (params) => <Label color="primary">{params.value}</Label>,
    },
    {
      id: '',
      field: 'totalPresent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Total Present',
      cellRenderer: (params) => <Label color="success">{params.value}</Label>,
    },
    {
      id: '',
      field: 'totalAbsent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Total Absent',
      cellRenderer: (params) => <Label color="error">{params.value}</Label>,
    },
    {
      id: '',
      field: 'status',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Status',
      cellRenderer: (params) => (
        <Label color={params.value === 'Inprogress' ? 'primary' : 'success'}>{params.value}</Label>
      ),
    },
    {
      id: '',
      field: 'description',
      align: 'center',
      flex: 1,
      headerName: 'Description',
    },
    {
      id: '',
      field: 'Action',
      align: 'center',
      flex: 1,
      maxWidth: 100,
      headerName: 'Action',
      cellRenderer: (params) => (
        <Tooltip title="Edit">
          <IconButton
            color="primary"
            sx={{ backgroundColor: 'whitesmoke' }}
            onClick={() =>
              router.push(`/student/batches/${params.data.batchId}/${params.data.attDate}`)
            }
          >
            <Iconify icon="ic:outline-edit-note" />
          </IconButton>
        </Tooltip>
      ),
    },
  ]);

  const [columnDefsTab2] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      headerName: 'S.No',
      flex: 1,
      maxWidth: 80,
      filter: false,
      cellStyle: { textAlign: 'center' },
    },
    {
      id: '',
      field: 'billNumber',
      headerName: 'Bill No',
      flex: 1,
      maxWidth: 120,
      cellRenderer: (params) => (
        <Label
          onClick={() =>
            router.push(`/student/batches/${params.data.batchId}/${params.data.attDate}`)
          }
          sx={{ cursor: 'pointer' }}
        >
          {params.value}
        </Label>
      ),
    },
    {
      id: '',
      field: 'studentName',
      headerName: 'Name',
      flex: 1,
      cellRenderer: (params) => (
        <Label
          onClick={() =>
            router.push(`/crm/customer/${params.data.cid}`)
          }
          color="secondary"
          sx={{ cursor: 'pointer' }}
        >
          {params.value}
        </Label>
      ),
    },
    {
      id: '',
      field: 'mobileNumber',
      flex: 1,
      cellStyle: { textAlign: 'center' },
      headerName: 'Mobile Number',
      cellRenderer: (params) => <Label color="primary">{params.value}</Label>,
    },
    {
      id: '',
      field: 'location',
      flex: 1,
      cellStyle: { textAlign: 'center' },
      headerName: 'Location',
      cellRenderer: (params) => <Label color="info">{params.value}</Label>,
    },
    {
      id: '',
      field: 'paymentStatus',
      flex: 1,
      cellStyle: { textAlign: 'center' },
      headerName: 'Payment Status',
      cellRenderer: (params) => <Label color="primary">{params.value}</Label>,
    },
    {
      id: '',
      field: 'amount',
      flex: 1,
      cellStyle: { textAlign: 'center' },
      headerName: 'Amount',
      cellRenderer: (params) => <Label color="warning">{params.value}</Label>,
    },
    {
      id: '',
      field: 'totalPresent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Total Present',
      cellRenderer: (params) => <Label color="success">{params.value}</Label>,
    },
    {
      id: '',
      field: 'totalAbsent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Total Absent',
      cellRenderer: (params) => <Label color="error">{params.value}</Label>,
    },
    {
      id: '',
      field: 'average',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      headerName: 'Percentage',
      cellRenderer: (params) => <Label color="secondary">{params.value}</Label>,
    },
  ]);

  const [columnDefsTab3] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      maxWidth: 100,
      filter: false,
    },
    {
      id: '',
      field: 'validationDate',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="secondary">No Data</Label>;
        }
        return <Label color="secondary">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalMarks',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="info">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalAttend',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="success">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalAbsent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="warning">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'View/Edit',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => (
        <Tooltip title="Edit">
          <IconButton
            color="primary"
            sx={{ backgroundColor: 'whitesmoke' }}
            onClick={() =>
              handleEditValidation(params.data)
            }
          >
            <Iconify icon="ic:outline-edit-note" />
          </IconButton>
        </Tooltip>
      ),
    },

  ])

  const [columnDefsTab4] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      maxWidth: 100,
      filter: false,
    },
    {
      id: '',
      field: 'validationDate',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="secondary">No Data</Label>;
        }
        return <Label color="secondary">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalMarks',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="info">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalAttend',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="success">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'totalAbsent',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => {
        if (!params.value) {
          return <Label color="info">No Data</Label>;
        }
        return <Label color="warning">{params.value}</Label>;
      },
    },
    {
      id: '',
      field: 'View/Edit',
      align: 'center',
      cellStyle: { textAlign: 'center' },
      flex: 1,
      cellRenderer: (params) => (
        <Tooltip title="Edit">
          <IconButton
            color="primary"
            sx={{ backgroundColor: 'whitesmoke' }}
            onClick={() =>
              handleEditMockValidation(params.data)
            }
          >
            <Iconify icon="ic:outline-edit-note" />
          </IconButton>
        </Tooltip>
      ),
    },

  ])
  const defaultColDef = useMemo(
    () => ({
      filter: 'agTextColumnFilter',
    }),
    []
  );

  const getBatchAttendanceReport = useCallback(
    async (batchId) => {
      const response = await getBatchAttendanceReportInfo(batchId);
      setBatchAttendanceReport(response);
    },
    [getBatchAttendanceReportInfo]
  );

  const getBatchValidation = useCallback(
    async (batchId) => {
      const response = await getValidation(batchId);
      setValidationData(response);
    },
    [getValidation]
  );

  const getMockCom = useCallback(
    async (batchId) => {
      const response = await getBatchMockCom(batchId);
      setMockComData(response);
    },
    [getBatchMockCom]
  );

  const studentReport = useCallback(
    async (batchId) => {
      try {
        const response = await getAllStudentReport(batchId);

        setStudentReportData(response);

        setValidationReport((prevValidationReport) => ({
          ...prevValidationReport,
          validationMarks: response.attInfo.map((item) => ({
            ...item,
            mark: 0,
          })),
        }));

        setMockComReport((prevMockComReport) => ({
          ...prevMockComReport,
          validationMarks: response.attInfo.map((item) => ({
            ...item,
            interviewMark: 0,
            communicationMark: 0,
          })),
        }));
      } catch (error) {
        console.error("Error fetching student report:", error);
      }
    },
    [getAllStudentReport]
  );

  useEffect(() => {
    if (load) {
      getBatchAttendanceReport(id);
      studentReport(id);
      getBatchValidation(id);
      getMockCom(id);
      setLoad(false);
    }
  }, [getBatchAttendanceReport, studentReport, id, load, getBatchValidation, getMockCom]);

  const handleDialogOpen = () => {
    setIsDialogOpen(true);
  };
  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setValidationReport({ batchId: id, validationDate: format(new Date(), 'dd/MM/yyyy'), totalMarks: 30, validationMarks: studentReportData.attInfo.map((item) => ({ ...item, mark: 0 })) });
  }

  const handlemockDialogOpen = () => {
    setIsDialogmockOpen(true)
  };
  const handlemockDialogClose = () => {
    setIsDialogmockOpen(false);
    setMockComReport({ batchId: id, validationDate: format(new Date(), 'dd/MM/yyyy'), totalMarks: 30, validationMarks: studentReportData.attInfo.map((item) => ({ ...item, interviewMark: 0, communicationMark: 0 })) });
  }

  const handleSubmit = async () => {
    const response = await createValidation(validationReport);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getBatchValidation(id);
      handleDialogClose();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

  const handleMockSubmit = async () => {
    const response = await createMockValidation(mockComReport);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getMockCom(id);
      handlemockDialogClose();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

  const handleEditValidation = (item) => {
    setValidationReport({ ...validationReport, ...item });
    setIsDialogOpen(true);
  }

  const handleEditMockValidation = (item) => {
    setMockComReport({ ...mockComReport, ...item });
    setIsDialogmockOpen(true);
  }

  return (
    <Container maxWidth="xxl">
      <Card
        sx={{
          padding: '10px',
          display: 'flex',
          justifyContent: 'space-around',
          flexWrap: 'wrap',
        }}
      >
        <div
          className="header trainerName"
          style={{
            display: 'flex',
            width: '100%',
            gap: '10px',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
          }}
        >
          <Stack
            direction="row"
            alignItems="center"
            onClick={() => {
              router.back();
            }}
            sx={{
              color: '#f79520',
              '&:hover': {
                color: '#1877f2',
                cursor: 'pointer',
              },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                padding: '5px',
                margin: '0',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <KeyboardArrowLeftIcon />
              <h5 style={{ margin: '0', padding: '0' }}>Back</h5>
            </Typography>
          </Stack>
          <Tooltip title="Batch Name">
            <Grid
              className="grid"
              item
              xs={12}
              md={6}
              sx={{
                flexGrow: '2',
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '0 5px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <h5
                style={{
                  color: 'grey',
                  margin: '0',
                  padding: '0',
                  display: 'flex',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  cursor: 'default',
                  width: '100%',
                }}
              >
                <Iconify
                  className="icon"
                  style={{ color: '#ff9b00', height: '28px', width: '28px' }}
                  icon="ic:twotone-school"
                />
                {`${studentReportData.batchInfo?.title || 'Nill'}`}
              </h5>
            </Grid>
          </Tooltip>
          <Tooltip title="Trainer Name">
            <Grid
              className="grid"
              item
              xs={12}
              md={6}
              style={{
                flexGrow: '2',
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '0 5px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <h5
                style={{
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  color: 'grey',
                  margin: '0',
                  padding: '0',
                  display: 'flex',
                  width: 'fit-content',
                  gap: '10px',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  cursor: 'default',
                }}
              >
                <Iconify
                  className="icon"
                  style={{ color: '#ff9b00', height: '28px', width: '28px' }}
                  icon="la:chalkboard-teacher"
                />
                {`${studentReportData.batchInfo?.trainnerName || 'Nill'}`}
              </h5>
            </Grid>
          </Tooltip>
          <Tooltip title="Total Students">
            <Grid
              className="totalCount grid"
              item
              xs={12}
              md={6}
              style={{
                flexGrow: '4',
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '0 5px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <h5
                style={{
                  color: 'grey',
                  margin: '0',
                  padding: '0',
                  display: 'flex',
                  width: '80%',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  cursor: 'default',
                }}
              >
                <Iconify
                  className="icon"
                  style={{ color: '#ff9b00', height: '28px', width: '28px' }}
                  icon="hugeicons:student-card"
                />
                {`${studentReportData.attInfo?.length || 'Nill'}`}
              </h5>
            </Grid>
          </Tooltip>
          <Tooltip title="Total no.of Days">
            <Grid
              className="grid"
              item
              xs={12}
              md={6}
              style={{
                flexGrow: '4',
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '0 5px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <h5
                style={{
                  color: 'grey',
                  margin: '0',
                  padding: '0',
                  display: 'flex',
                  width: '80%',
                  justifyContent: 'space-evenly',
                  alignItems: 'center',
                  cursor: 'default',
                }}
              >
                {' '}
                <Iconify
                  className="icon"
                  style={{ color: '#ff9b00', height: '28px', width: '28px' }}
                  icon="healthicons:i-schedule-school-date-time"
                />
                {` ${batchAttendanceReport.length}`}
              </h5>
            </Grid>
          </Tooltip>
          <Grid
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'end',
              gap: '10px',
              flexGrow: '1',
            }}
          >
            <Tooltip title="view">
              <IconButton
                color="dark"
                className="icon"
                variant="text"
                sx={{ backgroundColor: 'rgba(235,235,235)', borderRadius: '10px' }}
                onClick={() => router.push(`/student/batches/${id}/report`)}
              >
                <Iconify sx={{ width: 30, height: 20 }} icon="carbon:task-view" />
              </IconButton>
            </Tooltip>

            <Button
              variant="contained"
              color="inherit"
              sx={{ width: '100px' }}
              onClick={() =>
                router.push(`/student/batches/${id}/${format(new Date(), 'yyyy-MMM-dd')}`)
              }
              startIcon={<Iconify icon="eva:plus-fill" />}
            >
              New
            </Button>
          </Grid>
        </div>
      </Card>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', marginLeft: 1 }}>
          <Tabs 
           sx={{
            "& .MuiTab-root": {
              minHeight: 24, 
              paddingBottom:'0px',// Reduce tab height
              fontSize: "0.75rem",
            },
          }}
          value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab sx={{fontSize:'0.75rem'}} label="Syllabus Tracking"  {...a11yProps(0)} />
            <Tab sx={{fontSize:'0.75rem'}} label="Student Report" {...a11yProps(1)} />
            <Tab sx={{fontSize:'0.75rem'}} label="Project Report" {...a11yProps(2)} />
            <Tab
             sx={{fontSize:'0.75rem'}}
              label={
                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', alignItems: 'center', }}>
                  <Typography variant="caption">Validation</Typography>
                  <Button
                    size='small'
                    onClick={handleDialogOpen}
                    sx={{ backgroundColor: '#D2F7FF' }}
                  >
                    ADD
                  </Button>
                </Box>
              } {...a11yProps(3)} />
            <Tab label={
                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', alignItems: 'center', }}>
                  <Typography variant="caption">Mock</Typography>
                  <Button
                    size='small'
                    onClick={handlemockDialogOpen}
                    sx={{ backgroundColor: '#D2F7FF' }}
                  >
                    ADD
                  </Button>
                </Box>
              } {...a11yProps(4)} />
          </Tabs>
        </Box>
        <CustomTabPanel value={value} index={0}>
          {isMobile ? (
            <DataTable
              rowData={batchAttendanceReport}
              defaultColDef={defaultColDef}
              columnDefs={columnDefsTab1}
              onGridReady={(params) => {
                params.api.sizeColumnsToFit();
              }}
              domLayout="autoHeight"
            />
          ) : (
            <ListView page="Syllabus-Tracking" data={batchAttendanceReport} id={id} />
          )}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          {isMobile ? (
            <DataTable
              rowData={studentReportData.attInfo}
              defaultColDef={defaultColDef}
              columnDefs={columnDefsTab2}
              onGridReady={(params) => {
                params.api.sizeColumnsToFit();
              }}
              domLayout="autoHeight"
            />
          ) : (
            <ListView page="Student-Report" data={studentReportData.attInfo} />
          )}
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <CollapsibleTable rows={studentReportData.attInfo} />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>

          <Dialog
            open={isDialogOpen}
            maxWidth="sm"
            transitionDuration={{ enter: 500, exit: 500 }}
            sx={{
              '& .MuiDialog-paper': {
                width: '100%',
                maxWidth: '600px',
              },
            }}>

            <DialogTitle>Student Validation Marks</DialogTitle>
            <DialogContent>
              <Box sx={{ padding: '10px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', margin: 2, gap: 2 }}>
                  {/* Left Side: Date Picker */}
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Select Date"
                      format="dd/MM/yyyy"
                      value={parse(validationReport.validationDate, 'dd/MM/yyyy', new Date())}
                      onChange={(newValue) => setValidationReport({ ...validationReport, validationDate: format(newValue, 'dd/MM/yyyy') })}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>

                  {/* Right Side: Total Marks */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '10px' }}>Total Marks</span>
                    <TextField
                      variant="outlined"
                      sx={{
                        width: '80px', // Adjust width as needed
                        height: '30px',
                        '& .MuiOutlinedInput-root': { height: '30px' },
                      }}
                      type="number"
                      value={validationReport.totalMarks}
                      onChange={(e) => setValidationReport({ ...validationReport, totalMarks: e.target.value })}
                    />
                  </Box>
                </Box>
                <TableContainer component={Paper} sx={{ maxWidth: 500 }}>
                  <Table aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>S.No</strong></TableCell>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong> Mark</strong></TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {validationReport.validationMarks.map((item, index) => (
                        <TableRow key={item.id}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{item.studentName}</TableCell>
                          <TableCell>
                            <TextField
                              variant="outlined"
                              fullWidth
                              value={item.mark}
                              onChange={(e) => { setValidationReport({ ...validationReport, validationMarks: validationReport.validationMarks.map((mark, i) => (i === index ? { ...mark, mark: e.target.value } : mark)) }) }}
                              sx={{ width: '50px', height: '30px', '& .MuiOutlinedInput-root': { height: '30px' } }}
                              type="number"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>

                  </Table>
                </TableContainer>
              </Box>
            </DialogContent>

            <DialogActions>
              <Button onClick={handleDialogClose} color="primary">Cancel</Button>
              <Button onClick={handleSubmit} color="primary">Submit</Button>
            </DialogActions>
          </Dialog>


          <DataTable
            rowData={validationData}
            defaultColDef={defaultColDef}
            columnDefs={columnDefsTab3}
            domLayout="autoHeight"
          />
        </CustomTabPanel>

        <CustomTabPanel value={value} index={4}>
          <Dialog open={isDialogmockOpen} onClose={handlemockDialogClose} sx={{ width: '100%' }}>
            <DialogTitle>Student Mock Results</DialogTitle>
            <DialogContent>
              <Box sx={{ padding: '5px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', margin: 2, gap: 1 }}>
                  {/* Left Side: Date Picker */}
                  <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <DatePicker
                      label="Select Date"
                      format="dd/MM/yyyy"
                      slotProps={{ textField: { size: 'small' } }}
                      value={parse(mockComReport.validationDate, 'dd/MM/yyyy', new Date())}
                      onChange={(newValue) => setMockComReport({ ...mockComReport, validationDate: format(newValue, 'dd/MM/yyyy') })}
                      renderInput={(params) => <TextField {...params} fullWidth />}
                    />
                  </LocalizationProvider>

                  {/* Right Side: Total Marks */}
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '10px' }}>Total</span>
                    <TextField
                      variant="outlined"
                      sx={{
                        width: '50px', // Adjust width as needed
                        height: '40px',
                        '& .MuiOutlinedInput-root': { height: '30px' },
                      }}
                      type="number"
                      value={mockComReport.totalMarks}
                      onChange={(e) => setMockComReport({ ...mockComReport, totalMarks: e.target.value })}

                    />
                  </Box>
                </Box>
                <TableContainer component={Paper} sx={{ maxWidth: 900 }}>
                  <Table aria-label="simple table">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>S.No</strong></TableCell>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong>Interview Mark</strong></TableCell>
                        <TableCell><strong>Communication Mark</strong></TableCell>

                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {mockComReport.validationMarks.map((item, index) => (
                        <TableRow key={item.id}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{item.studentName}</TableCell>
                          <TableCell>
                            <TextField
                              variant="outlined"
                              fullWidth
                              value={item.interviewMark}
                              onChange={(e) => { setMockComReport({ ...mockComReport, validationMarks: mockComReport.validationMarks.map((mark, i) => (i === index ? { ...mark, interviewMark: e.target.value } : mark)) }) }}
                              sx={{ width: '50px', height: '30px', '& .MuiOutlinedInput-root': { height: '30px' } }}
                              type="number"
                            />
                          </TableCell>
                          <TableCell>
                            <TextField
                              variant="outlined"
                              value={item.communicationMark}
                              onChange={(e) => { setMockComReport({ ...mockComReport, validationMarks: mockComReport.validationMarks.map((mark, i) => (i === index ? { ...mark, communicationMark: e.target.value } : mark)) }) }}
                              fullWidth
                              sx={{ width: '50px', height: '30px', '& .MuiOutlinedInput-root': { height: '30px' } }}
                              type="number"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>

                  </Table>
                </TableContainer>
              </Box>
            </DialogContent>

            <DialogActions>
              <Button onClick={handlemockDialogClose} color="primary">Cancel</Button>
              <Button onClick={handleMockSubmit} color="primary">Submit</Button>
            </DialogActions>
          </Dialog>


          <DataTable
            rowData={mockComData}
            defaultColDef={defaultColDef}
            columnDefs={columnDefsTab4}
            domLayout="autoHeight"
          />
        </CustomTabPanel>

      </Box >
    </Container >
  );
}
