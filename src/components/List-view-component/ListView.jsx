import {
  Box,
  Typography,
  Stack,
  Tooltip,
  Avatar,
  useMediaQuery,
  IconButton,
  MenuItem,
  Menu,
  Button,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useState } from 'react';
import PropTypes from 'prop-types';
import { useRouter } from 'src/routes/hooks';
import Label from '../label';
import GradientProgress from '../progress/gradientProgress';
import Iconify from '../iconify';

const ListView = ({ data, onRowClick, page, secondRow, deletedata, editdata, id ,handleEdit}) => {
  const smallScreen = useMediaQuery('(max-width: 450px)');
  const [selectedItem, setSelectedItem] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const router = useRouter();

  const handleClick = (event, item) => {
    setAnchorEl(event.currentTarget);
    setSelectedItem(item);
  };
  const handleClose = () => {
    setAnchorEl(null);
    setSelectedItem(null);
  };

  return data === undefined ? (
    <div
      style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        zIndex: 100,
      }}
    >
      <GradientProgress />
    </div>
  ) : (
    <Box sx={{ padding: 1 }}>
      {page === 'followup'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Tooltip title="View Details">
                  <Avatar
                    sx={{ width: 50, height: 50 }}
                    key={item.id}
                    alt="profile image"
                    src={item.profile}
                  >
                    {!item.profile && item.assigneeName.charAt(0).toUpperCase()}
                  </Avatar>
                </Tooltip>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.uid)}
                          color="primary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.assigneeName}
                        </Label>
                      </Typography>
                      <Iconify icon="mdi:arrow-right-thin" sx={{ mx: 1 }} />
                      <Typography sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.cid)}
                          color="secondary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.customerName}
                        </Label>
                      </Typography>
                    </div>
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        whiteSpace: 'nowrap',
                        width: '180px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.fcontent}
                    </Typography>
                  </div>
                  <Typography
                    variant="body2"
                    sx={{
                      ml: 1,
                      alignSelf: 'flex-end',
                      fontSize: '10px',
                      width: '120px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.fdate}
                  </Typography>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'enquiries'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Tooltip title="View Details">
                  <Avatar
                    sx={{ width: 50, height: 50 }}
                    key={item.id}
                    alt="profile image"
                    src={item.profile}
                  >
                    {!item.profile && item.name.charAt(0).toUpperCase()}
                  </Avatar>
                </Tooltip>

                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.uid)}
                          color="primary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.assigneeName}
                        </Label>
                      </Typography>
                      <Iconify icon="mdi:arrow-right-thin" />

                      <Typography sx={{ fontSize: '14px' }}>
                        <Label
                          color="secondary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.name}
                        </Label>
                      </Typography>
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>
                  {!smallScreen ? (
                    <Typography
                      variant="body2"
                      sx={{
                        alignSelf: 'flex-end',
                      }}
                    >
                      <Label>{item.location}</Label>
                    </Typography>
                  ) : null}
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'user'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Tooltip title="View Details">
                  <Avatar
                    sx={{ width: 50, height: 50 }}
                    key={item.id}
                    alt="profile image"
                    src={item.profile}
                  >
                    {!item.profile && item.userName.charAt(0).toUpperCase()}
                  </Avatar>
                </Tooltip>

                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.uid)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.userName}
                        </Label>
                      </Typography>

                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            color="secondary"
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.deptName}
                          </Label>
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>
                  <Typography
                    variant="body2"
                    sx={{
                      alignSelf: 'flex-end',
                    }}
                  >
                    <Label color={item.active ? 'success' : 'error'}>
                      {item.active ? 'active' : 'Inactive'}
                    </Label>
                  </Typography>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {data === undefined ? (
        <GradientProgress />
      ) : page === 'batchtable' ? (
        data.map((item, index) => (
          <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
            <Stack direction="row" alignItems="center" spacing={2}>
              {/* <Tooltip title="View Details">
                <Avatar
                  sx={{ width: 50, height: 50 }}
                  key={item.id}
                  alt="profile image"
                  src={item.courseProfile}
                >
                  {!item.courseProfile && item.trainnerName.charAt(0).toUpperCase()}
                </Avatar>
              </Tooltip> */}
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Typography
                      variant="h6"
                      sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                    >
                      {item.trainnerName}
                    </Typography>
                    <Typography sx={{ fontSize: '14px' }}>
                      <Label
                        color="secondary"
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {item.courseName}
                      </Label>
                    </Typography>
                  </div>
                  <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                    {item.title}
                  </Typography>
                  <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                    <strong>Class Type :</strong> {item.classType}
                  </Typography>
                </div>
                <Typography
                  variant="body2"
                  sx={{
                    alignSelf: 'flex-end',
                  }}
                >
                  <Label
                    color={
                      item.status === 'New'
                        ? 'info'
                        : item.status === 'Closed'
                        ? 'error'
                        : 'success'
                    }
                  >
                    {item.status}
                  </Label>
                </Typography>
              </div>
            </Stack>
          </Box>
        ))
      ) : null}

      {page === 'assigneeChange'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.assigneeFrom)}
                          color="primary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.assigneeFromName}
                        </Label>
                      </Typography>
                      <Iconify icon="mdi:arrow-right-thin" sx={{ mx: 1 }} />

                      <Typography sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => secondRow(item.assigneeTo)}
                          color="secondary"
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.assigneeToName}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                  <Typography
                    variant="body2"
                    sx={{
                      alignSelf: 'flex-end',
                    }}
                  >
                    <Label color={item.active ? 'success' : 'error'}>
                      {item.active ? 'active' : 'Inactive'}
                    </Label>
                  </Typography>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'CRM report'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.cid)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.name}
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.courseName}
                          </Label>
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        alignSelf: 'flex-end',
                      }}
                    >
                      <Label>{item.assigneeName}</Label>
                    </Typography>{' '}
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {' '}
                      <Label> {item.statusCode} </Label>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'CRM'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <Avatar
                  sx={{ width: 50, height: 50 }}
                  key={item.id}
                  alt="profile image"
                  src={item.profile}
                >
                  {/* {!item.profile && item.userName.charAt(0).toUpperCase()} */}
                </Avatar>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="body1"
                        sx={{ fontSize: '18px', color: 'orange' }}
                        onClick={() => onRowClick(item.cid)}
                      >
                        {item.name}
                      </Typography>
                      {/* {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.courseName}
                          </Label>
                        </Typography>
                      ) : null} */}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.courseName}
                    </Typography>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.classType}
                    </Typography>
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          justifyContent: 'end',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <Label
                          sx={{
                            color:
                              item.priority === 'Low'
                                ? 'blue'
                                : item.priority === 'High'
                                ? '#e74c3c'
                                : '#28b463',
                          }}
                        >
                          {item.priority}
                        </Label>
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontSize: '1px', display: 'flex', justifyContent: 'flex-end' }}
                      >
                        <MoreVertIcon onClick={(event) => handleClick(event, item)} />
                      </Typography>
                      <Menu
                        anchorEl={anchorEl}
                        open={Boolean(anchorEl)}
                        onClose={handleClose}
                        PaperProps={{
                          sx: {
                            boxShadow: 'none',
                          },
                        }}
                      >
                        <MenuItem
                          onClick={() => {
                            editdata(selectedItem);
                            handleClose();
                          }}
                        >
                          <Iconify icon="ic:outline-edit-note" /> Edit
                        </MenuItem>
                        <MenuItem
                          onClick={() => deletedata(selectedItem.cid)}
                          sx={{ color: 'red' }}
                        >
                          <Iconify icon="material-symbols:delete-outline-rounded" /> Delete
                        </MenuItem>
                      </Menu>
                    </div>
                    <Typography
                      mt={4}
                      variant="body2"
                      sx={{
                        justifyContent: 'end',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Label sx={{ color: 'info' }}>{item.assigneeName}</Label>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'transaction'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.customerName}
                      </Typography>
                      <Typography sx={{ fontSize: '14px' }}>
                        {item.paymentType === '' ? (
                          <Label>no data</Label>
                        ) : (
                          <Label
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.paymentType}
                          </Label>
                        )}
                      </Typography>
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      <strong>Mobile No : </strong>
                      {item.mobileNumber}
                    </Typography>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      <strong>Course : </strong>
                      {item.course}
                    </Typography>
                  </div>

                  <div>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '16px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      <Label sx={{ color: 'black' }}> {item.amount}</Label>
                    </Typography>{' '}
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {' '}
                      <IconButton onClick={() => editdata(item)}>
                        <Iconify icon="ic:outline-edit-note" sx={{ color: 'blue' }} />
                      </IconButton>
                      <IconButton onClick={() => deletedata(item.id)}>
                        <Iconify
                          icon="material-symbols:delete-outline-rounded"
                          sx={{ color: 'red' }}
                        />
                      </IconButton>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'Onboard'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      {/* {smallScreen && (
                        <Avatar
                          alt={item.studentName}
                          src={item.value || '/path/to/default/avatar.jpg'}
                        />
                      )} */}
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                        onClick={() => onRowClick(item.cid)}
                      >
                        {item.studentName}
                      </Typography>
                    </div>
                    <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                      <strong>Course:</strong> {item.courseName}
                    </Typography>
                    {smallScreen ? (
                      <Typography
                        mt={0.5}
                        variant="body2"
                        sx={{ fontSize: '14px', color: '#6C757D' }}
                      >
                        <strong>Batch:</strong> {item.batchTitle}
                      </Typography>
                    ) : null}
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label sx={{ color: '#E95953' }}>Trainer: {item.trainnerName}</Label>
                      </Typography>
                      <Typography
                        mt={1}
                        variant="body2"
                        sx={{
                          color: '#0775FA',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label sx={{ color: '#0775FA' }}>Schedule: {item.scheduleTime}</Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'remainder'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                        onClick={() => onRowClick(item.uid)}
                      >
                        {item.customerName}
                      </Typography>
                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.assignee}
                          </Label>
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>

                  <div>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'end',
                      }}
                    >
                      <Label>{item.updateDate}</Label>
                    </Typography>{' '}
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {' '}
                      <IconButton onClick={() => editdata(item)}>
                        <Iconify icon="ic:outline-edit-note" sx={{ color: 'blue' }} />
                      </IconButton>
                      <IconButton onClick={() => deletedata(item.id)}>
                        <Iconify
                          icon="material-symbols:delete-outline-rounded"
                          sx={{ color: 'red' }}
                        />
                      </IconButton>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'syllabus'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.id)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.title}
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography
                          sx={{
                            fontSize: '14px',
                            maxWidth: '180px',
                            height: '25px',
                            lineHeight: '25px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            bgcolor: '#ddd',
                            px: 1,
                            borderRadius: '5px',
                          }}
                        >
                          {item.description}
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      <Label
                        onClick={() => onRowClick(item.uid)}
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {item.customerName}
                      </Label>
                    </Typography>
                    <Typography sx={{ fontSize: '14px' }}>
                      {item.paymentType === '' ? (
                        <Label>no data</Label>
                      ) : (
                        <Label
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.paymentType}
                        </Label>
                      )}
                    </Typography>
                  </div>
                  <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                    {item.mobileNumber}
                  </Typography>
                </div>

                <div>
                  {' '}
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: '12px',
                      display: 'flex',
                      justifyContent: 'end',
                    }}
                  >
                    <Label> {item.amount}</Label>
                  </Typography>{' '}
                  <Typography
                    mt={0.5}
                    variant="body2"
                    sx={{
                      fontSize: '12px',
                      display: 'flex',
                      justifyContent: 'end',
                    }}
                  >
                    {' '}
                    <IconButton onClick={() => editdata(item)}>
                      <Iconify icon="ic:outline-edit-note" sx={{ color: 'blue' }} />
                    </IconButton>
                    <IconButton onClick={() => deletedata(item.id)}>
                      <Iconify
                        icon="material-symbols:delete-outline-rounded"
                        sx={{ color: 'red' }}
                      />
                    </IconButton>
                  </Typography>{' '}
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'Onboard'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                {smallScreen && (
                  <Avatar
                    alt={item.studentName}
                    src={item.value || '/path/to/default/avatar.jpg'}
                  />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'start',
                        justifyContent: 'flex-start',
                        gap: '10px',
                      }}
                    >
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.uid)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          <Typography variant="body1" sx={{ fontSize: '10px', color: 'orange' }}>
                            {item.studentName}
                          </Typography>
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            color="secondary"
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.courseName}
                          </Label>
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      <Typography variant="body1" sx={{ fontSize: '9px' }}>
                        {item.batchTitle}
                      </Typography>
                    </Typography>
                  </div>

                  <div>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {item.trainnerName}
                    </Typography>{' '}
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {' '}
                      {item.scheduleTime}
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'remainder'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.uid)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.customerName}
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          <Label
                            sx={{
                              cursor: 'pointer',
                              '&:hover': {
                                textDecoration: 'underline',
                              },
                            }}
                          >
                            {item.assignee}
                          </Label>
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>

                  <div>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'end',
                      }}
                    >
                      <Label>{item.updateDate}</Label>
                    </Typography>{' '}
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {' '}
                      <IconButton onClick={() => editdata(item)}>
                        <Iconify icon="ic:outline-edit-note" sx={{ color: 'blue' }} />
                      </IconButton>
                      <IconButton onClick={() => deletedata(item.id)}>
                        <Iconify
                          icon="material-symbols:delete-outline-rounded"
                          sx={{ color: 'red' }}
                        />
                      </IconButton>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'syllabus'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.id)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.title}
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography
                          sx={{
                            fontSize: '14px',
                            maxWidth: '180px',
                            height: '25px',
                            lineHeight: '25px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                            bgcolor: '#ddd',
                            px: 1,
                            borderRadius: '5px',
                          }}
                        >
                          {item.description}
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      <Label
                        sx={{
                          cursor: 'pointer',
                          '&:hover': {
                            textDecoration: 'underline',
                          },
                        }}
                      >
                        {item.courseName}
                      </Label>
                    </Typography>
                  </div>
                  <div>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        alignSelf: 'flex-end',
                      }}
                    />
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {' '}
                      <Label> {item.status} </Label>
                    </Typography>{' '}
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{
                        fontSize: '12px',
                        display: 'flex',
                        justifyContent: 'end',
                      }}
                    >
                      {' '}
                      <IconButton onClick={() => editdata(item)}>
                        <Iconify icon="ic:outline-edit-note" sx={{ color: 'blue' }} />
                      </IconButton>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}
      {page === 'student report'
        ? data.map((item, index) => (
            <Box key={index} sx={{ borderBottom: '1px solid rgba(200,200,200,0.5)', padding: 1 }}>
              <Stack direction="row" alignItems="center" spacing={2}>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <Typography variant="body1" sx={{ fontSize: '14px' }}>
                        <Label
                          onClick={() => onRowClick(item.cid)}
                          sx={{
                            cursor: 'pointer',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          {item.studentName}
                        </Label>
                      </Typography>
                      {!smallScreen ? (
                        <Typography sx={{ fontSize: '14px' }}>
                          {item.billNumber > 0 ? (
                            <Label
                              sx={{
                                cursor: 'pointer',
                                '&:hover': {
                                  textDecoration: 'underline',
                                },
                              }}
                            >
                              {item.billNumber}
                            </Label>
                          ) : (
                            <Label>No data</Label>
                          )}
                        </Typography>
                      ) : null}
                    </div>
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {item.mobileNumber}
                    </Typography>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
                    {' '}
                    <Typography
                      variant="body2"
                      sx={{
                        alignSelf: 'flex-end',
                      }}
                    >
                      <Label color="success">{item.totalPresent}</Label>
                    </Typography>{' '}
                    <Typography mt={0.5} variant="body2" sx={{ fontSize: '12px' }}>
                      {' '}
                      <Label color="error"> {item.totalAbsent} </Label>
                    </Typography>{' '}
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'Student-Report'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.studentName}
                      </Typography>
                    </div>
                    <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                      <strong>Mobile:</strong> {item.mobileNumber}
                    </Typography>
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Location:</strong> {item.location}
                    </Typography>
                  </div>
                  <div>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label sx={{ color: '#E95953' }}>Total Absent: {item.totalAbsent}</Label>
                      </Typography>
                      <Typography
                        mt={1}
                        variant="body2"
                        sx={{
                          color: '#0775FA',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label
                          sx={{
                            color: '#0775FA',
                          }}
                        >
                          Total Present: {item.totalPresent}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
            </Box>
          ))
        : null}

      {page === 'Syllabus-Tracking'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                        onClick={() => router.push(`/student/batches/${id}/${item.attDate}`)}
                      >
                        {item.attDate}
                      </Typography>
                    </div>
                    <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                      <strong>Status :</strong>{' '}
                      <Label
                        sx={{
                          color: item.status === 'Inprogress' ? '#E95953' : '#28b463', // Conditional color based on priority
                        }}
                      >
                        {item.status}
                      </Label>
                    </Typography>
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Topic :</strong> {item.topic}
                    </Typography>
                  </div>
                  <div>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label sx={{ color: '#E95953' }}>Total Absent: {item.totalAbsent}</Label>
                      </Typography>
                      <Typography
                        mt={1}
                        variant="body2"
                        sx={{
                          color: '#0775FA',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label
                          sx={{
                            color: '#0775FA',
                          }}
                        >
                          Total Present: {item.totalPresent}
                        </Label>
                      </Typography>
                      <IconButton
                        color="primary"
                        sx={{ backgroundColor: 'whitesmoke' }}
                        onClick={() => router.push(`/student/batches/${id}/${item.attDate}`)}
                      >
                        <Iconify icon="ic:outline-edit-note" />
                      </IconButton>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}

      {page === 'Role-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                        onClick={() => router.push(`/student/batches/${id}/${item.attDate}`)}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}
      {page === 'Designation-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}
      {page === 'Status-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}

      {page === 'Department-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}

      {page === 'Lead-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Url/Link :</strong>{' '}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'blue', textDecoration: 'none' }}
                >
                  {item.url}
                </a>
              </Typography>
            </Box>
          ))
        : null}

      {page === 'FresherOrExprience-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}

      {page === 'courseType-view'
        ? data.map((item, index) => (
            <Box
              key={index}
              sx={{
                borderBottom: '1px solid rgba(200,200,200,0.5)',
                padding: 2,
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                backgroundColor: '#fff',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={3}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                      <Typography
                        variant="h6"
                        sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange' }}
                      >
                        {item.name}
                      </Typography>
                    </div>

                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Code :</strong> {item.code}
                    </Typography>
                  </div>
                  <div>
                  <Button sx={{ color: 'black'}} onClick={() => handleEdit(item)}>Edit</Button>
                    <div
                      style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E95953',
                          fontWeight: 'bold',
                          fontSize: '14px',
                          textAlign: 'right',
                        }}
                      >
                        <Label color={item.active ? 'success' : 'error'}>
                          {' '}
                          {item.active === true ? 'Active' : 'Inactive'}
                        </Label>
                      </Typography>
                    </div>
                  </div>
                </div>
              </Stack>
              <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                <strong>Description :</strong> {item.description}
              </Typography>
            </Box>
          ))
        : null}
        {
          page==='Student-att-view'
          ?(data.map((item,index)=>(
            <div>
            <Box
            key={index}
            sx={{
              borderBottom: '1px solid rgba(200,200,200,0.5)',
              padding: 2,
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              backgroundColor: '#fff',
            }}
          >
            <Stack direction="row" alignItems="center" spacing={3}>
              <div
                style={{
                  width: '100%',
                  display: {
                    '@media (max-width: 375px)': 'none', 
                    '@media (min-width: 376px)': 'flex', 
                  },
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                    {/* {smallScreen && (
                      <Avatar
                        alt={item.studentName}
                        src={item.value || '/path/to/default/avatar.jpg'}
                      />
                    )} */}
                    <Typography
                      variant="h6"
                      sx={{ fontSize: '20px', fontWeight: 'bold', color: 'orange', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}
                      onClick={() => onRowClick(item.cid)}
                    >
                      {item.trainnerName}
                    </Typography>
                  </div>
                  <Typography mt={1} variant="body2" sx={{ fontSize: '14px', color: '#6C757D' }}>
                    <strong>Course:</strong> {item.status}
                  </Typography>
                  {smallScreen ? (
                    <Typography
                      mt={0.5}
                      variant="body2"
                      sx={{ fontSize: '14px', color: '#6C757D' }}
                    >
                      <strong>Course Name:</strong> {item.courseName}
                    </Typography>
                  ) : null}
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#E95953',
                        fontWeight: 'bold',
                        fontSize: '14px',
                        textAlign: 'right',
                        display: 'block', 
                        whiteSpace: 'nowrap', 
                        overflow: 'hidden', 
                        textOverflow: 'ellipsis', 
                        maxWidth: '150px'
                      }}
                    >
                      <Label sx={{ color: '#E95953' }}>Trainer: {item.trainnerName}</Label>
                    </Typography>
                    <Typography
                      mt={1}
                      variant="body2"
                      sx={{
                        color: '#0775FA',
                        fontWeight: 'bold',
                        fontSize: '14px',
                        textAlign: 'right',
                      }}
                    >
                      <Label sx={{ color: '#0775FA' }}>Schedule: {item.scheduleTime}</Label>
                    </Typography>
                    <Typography
                      mt={1}
                      variant="body2"
                      sx={{
                        color: '#0775FA',
                        fontWeight: 'bold',
                        fontSize: '14px',
                        textAlign: 'right',
                      }}
                    >
                      <Label sx={{ color: '#0775FA' }}>Progress: {item.progress}</Label>
                    </Typography>
                  </div>
                </div>
              </div>
            </Stack>
          </Box>
          </div>
          )))
          :null
        }
    </Box>
  );
};

ListView.propTypes = {
  data: PropTypes.any,
  onRowClick: PropTypes.any,
  secondRow: PropTypes.any,
  page: PropTypes.any,
  deletedata: PropTypes.any,
  editdata: PropTypes.any,
  id: PropTypes.any,
  handleEdit: PropTypes.func.isRequired,
};
export default ListView;
