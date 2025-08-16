import * as React from 'react';
import './projectReport.css';
import { useState } from 'react';
import { useRouter } from 'src/routes/hooks';
import PropTypes from 'prop-types';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import ConfirmDialog from 'src/components/confirmdialog/confirm-dialog';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import TablePagination from '@mui/material/TablePagination';
import Scrollbar from 'src/components/scrollbar';
import UserTableHead from 'src/sections/user/user-table-head';
import TableNoData from 'src/sections/user/table-no-data';
import TableEmptyRows from 'src/sections/user/table-empty-rows';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { format, parse } from 'date-fns';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { emptyRows, applyFilter, getComparator } from 'src/sections/user/utils';
import UserTableToolbar from 'src/sections/user/user-table-toolbar';
import Label from 'src/components/label';
import useApiService from 'src/services/api_services';
import {
  CardContent,
  Chip,
  Divider,
  Grid,
  TextField,
  Button,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  useMediaQuery,
  // useMediaQuery,
} from '@mui/material';
import { useSnackbar } from 'src/components/snakbar/SnackbarContext';
import { Stack } from '@mui/system';

function Row(props) {
  const { row, index } = props;
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const { createProject, getProject, deleteProject } = useApiService();
  const [getStudentProject, setGetStudentProject] = useState([]);
  const [open, setOpen] = React.useState(false);
  const [edit, setEdit] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [errors, setErrors] = useState({});
  const [itemToDelete, setItemToDelete] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  // const smallScreen = useMediaQuery('(max-width: 600px)');
  const tabsize = useMediaQuery ('(min-width: 750px)');


  const [formData, setFormData] = useState({
    startDate: format(new Date(), 'yyyy-MMM-dd'),
    endDate: format(new Date(), 'yyyy-MMM-dd'),
    domain: '',
    projectTitle: '',
    url: '',
    projectName: '',
    projectDescription: '',
    roleAndResponsibility: '',
    studentId: row.id,
  });
  const getProjectDetails = React.useCallback(
    async (studentId) => {
      const response = await getProject(studentId);
      setGetStudentProject(response);
    },
    [getProject]
  );

  const saveProject = async () => {
    if (validate()) {
      setOpen(false);
      handleClose();
      const response = await createProject(formData);
      if (response.status === 'OK') {
        showSnackbar(response.message, 'success');
      } else {
        showSnackbar(response.message, 'warning');
      }
    }
  };

  const updateProject = async () => {
    if (validate()) {
      setOpen(!open);
      handleClose();
      const response = await createProject(formData);
      if (response.status === 'OK') {
        showSnackbar(response.message, 'success');
      } else {
        showSnackbar(response.message, 'warning');
      }
    }
  };
  const handleDelete = async () => {
    setOpen(!open);
    handleCloseDelete();
    const response = await deleteProject(itemToDelete);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

    const validate = () => {
      const error = {};
  
      if (!formData.startDate) {
        error.startDate = 'Date is required';
      }
      if (!formData.endDate) {
        error.endDate = 'Date is required';
      }
      if (!formData.domain) {
        error.domain = 'Domain is required';
      }
      if (!formData.projectTitle) {
        error.projectTitle = 'Project Title is required';
      }
      if (!formData.url) {
        error.url = 'url is required';
      }
      if (!formData.projectName) {
        error.projectName = 'Project name is required';
      }
      if (!formData.projectDescription) {
        error.projectDescription = 'Project description is required';
      }
      if (!formData.roleAndResponsibility) {
        error.roleAndResponsibility = 'Role and Responsibility is required';
      }
      if (!formData.studentId) {
        error.studentId = 'Student id is required';
      }
     
      setErrors(error);
      return Object.keys(error).length === 0;
    };

    const handleClose = () => {
      setOpenDialog(false);
      setEdit(false);
      setFormData({
        startDate: format(new Date(), 'yyyy-MMM-dd'),
        endDate: format(new Date(), 'yyyy-MMM-dd'),
        domain: '',
        projectTitle: '',
        url: '',
        projectName: '',
        projectDescription: '',
        roleAndResponsibility: '',
        studentId: row.id,
      })
      setErrors('');
    };

    const handleEdit = (rowData) => {
      setEdit(true);
      setFormData({
        id: rowData.id,
        startDate: rowData.startDate,
        endDate: rowData.endDate,
        domain: rowData.domain,
        projectTitle: rowData.projectTitle,
        url: rowData.url,
        projectName: rowData.projectName,
        projectDescription: rowData.projectDescription,
        roleAndResponsibility: rowData.roleAndResponsibility,
        studentId: rowData.studentId,
      })
      setOpenDialog(true);
    };


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleDialogOpen = () => {
    setOpenDialog(true); // Open the dialog
  };

  const handleDialogClose = () => {
    setOpenDialog(false); // Close the dialog without submitting
  };

  const handleClickDelete = (item) => {
    setItemToDelete(item);
    setConfirmDelete(true);
  };

  const handleCloseDelete = () => {
    setConfirmDelete(false);
    setItemToDelete(null);
  };

  const handleExpand = (stuId) => {
    setOpen(!open);
    getProjectDetails(stuId);
  };

  return (
    <>
    {tabsize ? 
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell sx={{ width: '20px' }}>
          <IconButton aria-label="expand row" size="small" onClick={() => handleExpand(row.id)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{index + 1}</TableCell>
        <TableCell>
          <Label
            color="info"
            onClick={() => router.push(`/crm/customer/${row.cid}`)}
          >
            {row.studentName}
          </Label>
        </TableCell>
        <TableCell align="center">
          <Label sx={{ color: 'blue'}}>{row.mobileNumber}</Label>
        </TableCell>
        <TableCell align="center">
          <Label sx={{ color: 'green' }}>{row.totalPresent}</Label>
        </TableCell>
        <TableCell align="center">
          <Label sx={{ color: 'red' }}>{row.totalAbsent}</Label>
        </TableCell>
        <TableCell align="center">
          <Label color="secondary">{row.average}</Label>
        </TableCell>
        <TableCell align="center">
          <div>
            <Button variant="contained" onClick={handleDialogOpen}>
              Add
            </Button>

            <ConfirmDialog
              text="Delete"
              confirmPopup={confirmDelete}
              handleExit={handleDelete}
              handleClosePopup={handleCloseDelete}
            />

            {/* Dialog */}
            <Dialog
              maxWidth="md"
              open={openDialog}
              onClose={handleDialogClose}
              PaperProps={{
                component: 'form',
                onSubmit: (event) => {
                  event.preventDefault();
                  if (edit) {
                    updateProject();
                  } else {
                    saveProject();
                  }
                },
              }}
            >
              <DialogTitle>Project Form</DialogTitle>
              <DialogContent>
                <Box sx={{ width: '100%', padding: 2 }}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      md={6}
                      lg={4}
                      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          sx={{ width: '100%' }}
                          value={parse(formData.startDate, 'yyyy-MMM-dd', new Date())}
                          name="startDate"
                          label="Start Date"
                          format="yyyy-MMM-dd"
                          onChange={(newValue) => {
                            setFormData((prevState) => ({
                              ...prevState,
                              startDate: format(newValue, 'yyyy-MMM-dd'),
                            }));
                          }}
                          error={Boolean(errors.startDate)}
                          helperText={errors.startDate}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid
                      item
                      xs={12}
                      md={4}
                      lg={4}
                      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          sx={{ width: '100%' }}
                          value={parse(formData.endDate, 'yyyy-MMM-dd', new Date())}
                          name="endDate"
                          label="End Date"
                          format="yyyy-MMM-dd"
                          onChange={(newValue) => {
                            setFormData((prevState) => ({
                              ...prevState,
                              endDate: format(newValue, 'yyyy-MMM-dd'),
                            }));
                          }}
                          error={Boolean(errors.endDate)}
                          helperText={errors.endDate}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField
                        label="Student ID"
                        name="studentId"
                        type="text"
                        value={formData.studentId}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.studentId)}
                        helperText={errors.studentId}
                      >
                        {row.studentName}
                      </TextField>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Domain"
                        name="domain"
                        value={formData.domain}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.domain)}
                        helperText={errors.domain}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Project Title"
                        name="projectTitle"
                        value={formData.projectTitle}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectTitle)}
                        helperText={errors.projectTitle}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="Project Name"
                        name="projectName"
                        value={formData.projectName}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectName)}
                        helperText={errors.projectName}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        label="Project Description"
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectDescription)}
                        helperText={errors.projectDescription}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="URL"
                        name="url"
                        value={formData.url}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.url)}
                        helperText={errors.url}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Role and Responsibility"
                        name="roleAndResponsibility"
                        value={formData.roleAndResponsibility}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.roleAndResponsibility)}
                        helperText={errors.roleAndResponsibility}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </DialogContent>

              <DialogActions>
                <Button onClick={handleDialogClose} color="secondary">
                  Cancel
                </Button>
                <Button type="submit" color="primary">
                  Submit
                </Button>
              </DialogActions>
            </Dialog>
          </div>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={8}>
          <Collapse in={open} timeout="auto" unmountOnExit>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 'auto',
                    backgroundColor: '#f4f6f8',
                    padding: { xs: 1, sm: 3, md: 4 }, // Adjust padding for smaller screens
                    borderRadius: '20px',
                  }}
                >
                  <Grid container spacing={3}>
                    {getStudentProject.length === 0
                 ? <Grid item xs={12}><Typography variant="h6" align="center">NO PROJECT</Typography></Grid>
               : getStudentProject.map((project, i) => (
                          <Grid item xs={12} sm={6} md={6} key={i}>
                            <Card>
                              <CardContent>
                                <Typography variant="h5">
                                  PROJECT TITLE: <strong>{project.projectTitle}</strong>
                                </Typography>
                                <Typography variant="body2">
                                  Domain: <strong>{project.domain}</strong>
                                </Typography>
                                <Grid container spacing={2}>
                                  <Grid item xs={6}>
                                    <Typography variant="body2">Start date:</Typography>
                                    <Typography variant="body2">{project.startDate}</Typography>
                                  </Grid>
                                  <Grid item xs={6}>
                                    <Typography variant="body2">End date:</Typography>
                                    <Typography variant="body2">{project.endDate}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">Responsibility:</Typography>
                                    <Typography variant="body2">{project.roleAndResponsibility}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">Description:</Typography>
                                    <Typography variant="body2">{project.projectDescription}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">URL:</Typography>
                                    <Typography variant="body2">{project.url}</Typography>
                                  </Grid>
                                </Grid>
                                
                                <Divider sx={{ my: 1 }} />
                                <Grid
                                  item
                                  xs={12}
                                  sx={{ display: 'flex', justifyContent: 'space-between' }}
                                >
                                  <Chip
                                    label="EDIT"
                                    color="secondary"
                                    onClick={() => handleEdit(project)}
                                    sx={{
                                      fontWeight: 'bold',
                                      padding: '6px 12px',
                                      borderRadius: 16,
                                      textTransform: 'uppercase',
                                    }}
                                  />
                                  <Chip
                                    label="DELETE"
                                    onClick={() => handleClickDelete(project.id)}
                                    color="error"
                                    sx={{
                                      fontWeight: 'bold',
                                      padding: '6px 12px',
                                      borderRadius: 16,
                                      textTransform: 'uppercase',
                                    }}
                                  />
                                </Grid>
                         
                              </CardContent>
                            </Card>
                          </Grid>
                        ))}
                  </Grid>
                </Box>  
          </Collapse>
        </TableCell>
      </TableRow>
      </>
      
       :
       
       <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
       <Stack direction="row" alignItems="center" spacing={2}>
       <IconButton aria-label="expand row" size="small" onClick={() => handleExpand(row.id)}>
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
         <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
           <div>
             <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Typography variant="body1" sx={{ fontSize: '16px' }}>
                 <Label
                  
                  style={{
                  
                      margin: '0',
                      padding: '0',
                      display: 'inline-block',         // Use block or inline-block (not flex) for ellipsis to work
                      width: '150px',           // Set the width for text overflow
                      cursor: 'default',
                      textOverflow: 'ellipsis', // Display ellipsis when content overflows
                      overflow: 'hidden',       // Hide overflowed content
                      whiteSpace: 'nowrap', 
                      height: '25px', 
                      lineHeight: '2.0',
                      
    
                    }}
                 >
                   {row.studentName}
                 </Label>
               </Typography>
               
             </div>
             <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
               {row.mobileNumber}
             </Typography>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
             {' '}
             <div>
             <Button variant="contained" sx={{ padding: '6px 12px' }} onClick={handleDialogOpen}>
              Add
            </Button>
            <ConfirmDialog
              text="Delete"
              confirmPopup={confirmDelete}
              handleExit={handleDelete}
              handleClosePopup={handleCloseDelete}
            />

            {/* Dialog */}
            <Dialog
              maxWidth="md"
              open={openDialog}
              onClose={handleDialogClose}
              PaperProps={{
                component: 'form',
                onSubmit: (event) => {
                  event.preventDefault();
                  if (edit) {
                    updateProject();
                  } else {
                    saveProject();
                  }
                },
              }}
            >
              <DialogTitle>Project Form</DialogTitle>
              <DialogContent>
                <Box sx={{ width: '100%', padding: 2 }}>
                  <Grid container spacing={2}>
                    <Grid
                      item
                      xs={12}
                      md={6}
                      lg={4}
                      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          sx={{ width: '100%' }}
                          value={parse(formData.startDate, 'yyyy-MMM-dd', new Date())}
                          name="startDate"
                          label="Start Date"
                          format="yyyy-MMM-dd"
                          onChange={(newValue) => {
                            setFormData((prevState) => ({
                              ...prevState,
                              startDate: format(newValue, 'yyyy-MMM-dd'),
                            }));
                          }}
                          error={Boolean(errors.startDate)}
                          helperText={errors.startDate}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid
                      item
                      xs={12}
                      md={4}
                      lg={4}
                      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}
                    >
                      <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <DatePicker
                          sx={{ width: '100%' }}
                          value={parse(formData.endDate, 'yyyy-MMM-dd', new Date())}
                          name="endDate"
                          label="End Date"
                          format="yyyy-MMM-dd"
                          onChange={(newValue) => {
                            setFormData((prevState) => ({
                              ...prevState,
                              endDate: format(newValue, 'yyyy-MMM-dd'),
                            }));
                          }}
                          error={Boolean(errors.endDate)}
                          helperText={errors.endDate}
                        />
                      </LocalizationProvider>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <TextField
                        label="Student ID"
                        name="studentId"
                        type="text"
                        value={formData.studentId}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.studentId)}
                        helperText={errors.studentId}
                    >
                        {row.studentName}
                      </TextField>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Domain"
                        name="domain"
                        value={formData.domain}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.domain)}
                        helperText={errors.domain}
                        
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Project Title"
                        name="projectTitle"
                        value={formData.projectTitle}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectTitle)}
                        helperText={errors.projectTitle}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        label="Project Name"
                        name="projectName"
                        value={formData.projectName}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectName)}
                        helperText={errors.projectName}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        label="Project Description"
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.projectDescription)}
                        helperText={errors.projectDescription}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="URL"
                        name="url"
                        value={formData.url}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.url)}
                        helperText={errors.url}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        label="Role and Responsibility"
                        name="roleAndResponsibility"
                        value={formData.roleAndResponsibility}
                        onChange={handleChange}
                        fullWidth
                        error={Boolean(errors.roleAndResponsibility)}
                        helperText={errors.roleAndResponsibility}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </DialogContent>

              <DialogActions>
                <Button onClick={handleDialogClose} color="secondary">
                  Cancel
                </Button>
                <Button type="submit" color="primary">
                  Submit
                </Button>
              </DialogActions>
            </Dialog>
          </div>
            
           </div>

           
         </div>
       
       </Stack>
       <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                {/* Profile card */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 'auto',
                    backgroundColor: '#f4f6f8',
                    padding: { xs: 1, sm: 3, md: 4 }, // Adjust padding for smaller screens
                    borderRadius: '20px',
                  }}
                >
                  <Grid container spacing={3}>
                    {/* Right Column (Task Card) */}
                    {getStudentProject.length === 0
                    ? <Grid item xs={12}><Typography variant="h6" align="center">NO PROJECT</Typography></Grid>  // No padding and no grid size
                          : getStudentProject.map((project, i) => (
                          <Grid item xs={12} sm={6} md={4} key={i}>
                            <Card>
                              <CardContent>
                                <Typography variant="h5">
                                  PROJECT TITLE: <strong>{project.projectTitle}</strong>
                                </Typography>
                                <Typography variant="body2">
                                  Domain: <strong>{project.domain}</strong>
                                </Typography>
                                <Grid container spacing={2}>
                                  <Grid item xs={6}>
                                    <Typography variant="body2">Start date:</Typography>
                                    <Typography variant="body2">{project.startDate}</Typography>
                                  </Grid>
                                  <Grid item xs={6}>
                                    <Typography variant="body2">End date:</Typography>
                                    <Typography variant="body2">{project.endDate}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">Responsibility:</Typography>
                                    <Typography variant="body2">{project.roleAndResponsibility}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">Description:</Typography>
                                    <Typography variant="body2">{project.projectDescription}</Typography>
                                  </Grid>
                                  <Grid item xs={12}>
                                    <Typography variant="body2">URL:</Typography>
                                    <Typography variant="body2">{project.url}</Typography>
                                  </Grid>
                                </Grid>
                                
                                <Divider sx={{ my: 1 }} />
                                <Grid
                                  item
                                  xs={12}
                                  sx={{ display: 'flex', justifyContent: 'space-between' }}
                                >
                                  <Chip
                                    label="EDIT"
                                    color="secondary"
                                    onClick={() => handleEdit(project)}
                                    sx={{
                                      fontWeight: 'bold',
                                      padding: '6px 12px',
                                      borderRadius: 16,
                                      textTransform: 'uppercase',
                                    }}
                                  />
                                  <Chip
                                    label="DELETE"
                                    onClick={() => handleClickDelete(project.id)}
                                    color="error"
                                    sx={{
                                      fontWeight: 'bold',
                                      padding: '6px 12px',
                                      borderRadius: 16,
                                      textTransform: 'uppercase',
                                    }}
                                  />
                                </Grid>
                         
                              </CardContent>
                            </Card>
                          </Grid>
                        ))}
                  </Grid>
                </Box>
              </Typography>
            </Box>
          </Collapse>
     </Box>
     }
    </>
  );
}

Row.propTypes = {
  row: PropTypes.any,
  index: PropTypes.any,
};

export default function CollapsibleTable({ rows }) {
  const [order, setOrder] = useState('asc');
  const [selected, setSelected] = useState([]);
  const [orderBy, setOrderBy] = useState('name');
  const [filterName, setFilterName] = useState('');
  const [page, setPage] = useState(0);
  // const [leadData, setLeadsData] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const tabsize = useMediaQuery ('(min-width: 750px)');



  const handleSort = (event, id) => {
    const isAsc = orderBy === id && order === 'asc';
    if (id !== '') {
      setOrder(isAsc ? 'desc' : 'asc');
      setOrderBy(id);
    }
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelecteds = rows.map((n) => n.name);
      setSelected(newSelecteds);
      return;
    }
    setSelected([]);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleFilterByName = (event) => {
    setPage(0);
    setFilterName(event.target.value);
  };

  const dataFiltered = applyFilter({
    inputData: rows,
    comparator: getComparator(order, orderBy),
    filterName,
  });

  const notFound = !dataFiltered.length && !!filterName;

  return (
    <>
    { tabsize ? 
    <Container sx={{ padding: '0' }}>
      <Card sx={{ padding: '0' }}>
        <UserTableToolbar
          numSelected={selected.length}
          filterName={filterName}
          onFilterName={handleFilterByName}
        />
        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset', width: '100%' }}>
            <Table>
              <UserTableHead
                order={order}
                orderBy={orderBy}
                rowCount={rows.length}
                numSelected={selected.length}
                onRequestSort={handleSort}
                onSelectAllClick={handleSelectAllClick}
                headLabel={[
                  { id: '', label: 'view' },
                  { id: '', label: 'S.no' },
                  { id: 'studentName', label: 'Name', align: 'left' },
                  { id: 'mobileNumber', label: 'Mobile No', align: 'center' },
                  { id: 'totalPresent', label: 'Present', align: 'center' },
                  { id: 'totalAbsent', label: 'Absent', align: 'center' },
                  { id: 'average', label: 'Average', align: 'center' },
                  { id: '', label: 'Project', align: 'center' },
                ]}
              />
              <TableBody>
                {dataFiltered
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row, index) => (
                    <Row key={row.name} row={row} index={index} />
                  ))}
                <TableEmptyRows height={1} emptyRows={emptyRows(page, rowsPerPage, rows.length)} />
                {notFound && <TableNoData query={filterName} />}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>
        <TablePagination
          page={page}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </Container> : 
    <>
    {dataFiltered.map((row , index)=>
<Row key={row.name} row={row} index={index}/>
    )}
    </>
  }
  </>
  );
}

CollapsibleTable.propTypes = {
  rows: PropTypes.any,
};
