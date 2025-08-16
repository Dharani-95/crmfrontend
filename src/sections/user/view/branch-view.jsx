import React, { forwardRef, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'src/routes/hooks';
import Container from '@mui/material/Container';
import { Card, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody, TextField, DialogContent, Dialog, Slide, DialogTitle, DialogContentText, DialogActions, Grid, Tooltip, IconButton } from '@mui/material';
import Stack from '@mui/material/Stack';
import { useSnackbar } from 'src/components/snakbar/SnackbarContext';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import useApiService from 'src/services/api_services';
import Iconify from 'src/components/iconify';
import TableContainer from '@mui/material/TableContainer';
import TablePagination from '@mui/material/TablePagination';
import ConfirmDialog from '../../../components/confirmdialog';
import Scrollbar from '../../../components/scrollbar';
import { emptyRows } from '../utils';
import TableEmptyRows from '../table-empty-rows';


const Transition = forwardRef((props, ref) => <Slide direction="left" ref={ref} {...props} />);

export default function ChennaiView() {

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(false);
  const [load, setLoad] = useState(true);
  const [errors, setError] = useState({});
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const { getBranches, createBranch, deleteBranches } = useApiService();

  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [getData, setGetData] = useState([]);
  const [branch, setBranch] = useState(
    {
      "id": 0,
      "branchName": "",
      "branchCode": "",
      "branchAddress": "",
      "branchdescription": ""
    }
  )

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleClickOpen = () => {
    setOpen(true);
  };
  const getAllBranchdata = useCallback(async () => {
    const response = await getBranches();
    setGetData(response);
    setLoad(false);
  }, [getBranches]);

  useEffect(() => {
    if (load) {
      getAllBranchdata();
    }
  }, [load, getAllBranchdata]);

  const saveBranch = async () => {
    const response = await createBranch(branch);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getAllBranchdata();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };
  const updateBranch = async () => {
    const response = await createBranch(branch);
    if (response.status === 'OK') {
      showSnackbar(response.message, 'success');
      getAllBranchdata();
    } else {
      showSnackbar(response.message, 'warning');
    }
  };

  const handleDeleteBatch = async () => {
    const response = await deleteBranches(itemToDelete);
    handleCloseDelete();
    if (response.status === "OK") {
      showSnackbar(response.message, 'success');
      getAllBranchdata();
    } else {
      showSnackbar(response.message, 'warning');
    }
  }

  const handleCloseDelete = () => {
    setConfirmDelete(false);
    setItemToDelete(null);
  };

  const handleClickDelete = (item) => {
    setItemToDelete(item);
    setConfirmDelete(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEdit(false);
    setBranch({
      "id": 0,
      "branchName": "",
      "branchCode": "",
      "branchAddress": "",
      "branchdescription": ""
    });
    setError('');
  };
  const handleEdit = (row) => {
    setEdit(true);
    setBranch(
      {
        "id": row.id,
        "branchName": row.branchName,
        "branchCode": row.branchCode,
        "branchAddress": row.branchAddress,
        "branchdescription": row.branchdescription
      }
    );
    setOpen(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBranch((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    if (name === 'branchName' || name === 'branchCode' || name === 'branchAddress' || name === 'branchdescription') {
      if (!value) {
        setError((prevState) => ({
          ...prevState,
          [name]: 'This filed is required',
        }));
      } else {
        setError((prevState) => ({
          ...prevState,
          [name]: '',
        }));
      }
    }
  };
  const validate = () => {
    const error = {};
    if (!branch.branchName) {
      error.branchName = 'Name is required';
    }
    if (!branch.branchCode) {
      error.branchCode = 'branchCode is required';
    }
    if (!branch.branchAddress) {
      error.branchAddress = 'branchAddress is required';
    }
    if (!branch.branchdescription) {
      error.branchdescription = 'description is required';
    }
    setError(error);
    return Object.keys(error).length === 0;
  };

  return (
    <Container maxWidth="xxl">
      <Card>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={0}
          padding={1}

        >
          {/* Back button section */}
          <Stack
            direction="row"
            alignItems="center"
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
            <Typography variant="h6">Branch</Typography>
          </Stack>

          {/* Button to add new course */}
          <Button
            variant="contained"
            color="inherit"
            onClick={handleClickOpen}
            startIcon={<Iconify icon="eva:plus-fill" />}
          >
            New
          </Button>
          <Dialog
            onBackdropClick="false"
            open={open}
            onClose={handleClose}
            TransitionComponent={Transition}
            fullWidth
            maxWidth="xs"
            keepMounted
            PaperProps={{
              component: 'form',
              onSubmit: (event) => {
                event.preventDefault();
                if (validate()) {
                  if (edit) {
                    updateBranch();
                  } else {
                    saveBranch();
                  }
                  handleClose();
                }
              },
            }}
          >
            <DialogTitle color="#f79520">{edit ? 'Update Branch' : 'Create Branch'}</DialogTitle>
            <DialogContent>
              <Stack spacing={1}>
                <DialogContentText>Create Branch</DialogContentText>
                <Grid
                  container
                  spacing={{ sx: 0, md: 1 }}
                  direction="row"
                  justifyContent="flex-start"
                  sx={{ flexDirection: { xs: 'column', md: 'row', lg: 'row' } }}
                >
<div style={{
  display: "grid",
  width: "100%",
  gridTemplateColumns: "100%",
  gap:"0.5rem"
}}>
                  <Grid item xs={12} md={11}>
                    <TextField
                      autoFocus
                      margin="dense"
                      id="name"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="branchName"
                      value={branch.branchName}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="fluent:people-chat-24-filled"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div>Branch Name *</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.branchName)}
                      helperText={errors.branchName}
                    />
                  </Grid>
                  <Grid item xs={12} md={11}>
                    <TextField
                      autoFocus
                      margin="dense"
                      id="code"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="branchCode"
                      inputProps={{ style: { textTransform: 'uppercase' } }}
                      value={branch.branchCode}
                      disabled={edit}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="gravity-ui:folder-code"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div>Branch Code *</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.branchCode)}
                      helperText={errors.branchCode}
                    />
                  </Grid>
                  <Grid item xs={12} md={11}>
                    <TextField
                      autoFocus
                      margin="dense"
                      id="url"
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="branchAddress"
                      value={branch.branchAddress}
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify
                            sx={{ marginRight: '4px' }}
                            icon="arcticons:urlsanitizer"
                            width="1.2rem"
                            height="1.2rem"
                          />
                          <div>Branch Address *</div>
                        </Grid>
                      }
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.branchAddress)}
                      helperText={errors.branchAddress}
                    />
                  </Grid>
                  <Grid item xs={12} md={11}>
                    <TextField
                      margin="dense"
                      id="branchdescription"
                      maxRows={5}
                      minRows={3}
                      value={branch.branchdescription}
                      multiline
                      onChange={handleChange}
                      onBlur={handleChange}
                      name="branchdescription"
                      label={
                        <Grid item style={{ display: 'flex', alignItems: 'center' }}>
                          <Iconify sx={{ marginRight: '4px' }} icon="material-symbols-light:description-rounded" width="1.2rem" height="1.2rem" />
                          <div> Description *</div>
                        </Grid>}
                      type="text"
                      fullWidth
                      variant="outlined"
                      error={Boolean(errors.branchdescription)}
                      helperText={errors.branchdescription}
                    />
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
        <ConfirmDialog
          text="Would you like to remove the branch, it will be erased."
          confirmPopup={confirmDelete}
          handleExit={handleDeleteBatch}
          handleClosePopup={handleCloseDelete}
        />

        {/* Table Section */}
        <Scrollbar>
          <TableContainer sx={{ overflow: 'unset' }}>
            <Table sx={{ minWidth: 800 }}>
              <TableHead>
                <TableRow>
                  <TableCell>S.No</TableCell>
                  <TableCell>Branch Name</TableCell>
                  <TableCell>Branch Code</TableCell>
                  <TableCell>Branch Address</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(getData) && getData.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No branches available
                    </TableCell>
                  </TableRow>
                ) : (
                  getData
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => (
                      <TableRow sx={{ height: '25px' }} key={row.id}>
                        <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                        <TableCell>{row.branchName}</TableCell>
                        <TableCell>{row.branchCode}</TableCell>
                        <TableCell>{row.branchAddress}</TableCell>
                        <TableCell>{row.branchdescription}</TableCell>
                        <TableCell>
                          <Tooltip title="Edit">
                            <IconButton onClick={() => handleEdit(row)}>
                              <Iconify icon="ic:outline-edit-note" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton onClick={() => handleClickDelete(row.id)}>
                              <Iconify icon="material-symbols:delete-outline-rounded" sx={{ color: 'red' }} />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                )}
                <TableEmptyRows
                  height={77}
                  emptyRows={emptyRows(page, rowsPerPage, getData.length)}
                />
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>
        <TablePagination
          page={page}
          component="div"
          count={getData.length}
          rowsPerPage={rowsPerPage}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />

      </Card>
    </Container>
  );
}
