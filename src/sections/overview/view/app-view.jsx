import { useSelector } from 'react-redux';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'src/routes/hooks';
import { Link } from 'react-router-dom';
import { Tooltip, Typography ,IconButton,Grid,Card,Avatar,Badge,Box,Container} from '@mui/material';
import Iconify from 'src/components/iconify';
import useApiService from 'src/services/api_services';
import AppNewsUpdate from '../app-news-update';
import AppCurrentVisits from '../app-current-visits';
import AppWidgetSummary from '../app-widget-summary';
import AppConversionRates from '../app-conversion-rates';
import BasicBars from '../app-transaction-weekly-barchat';
import CustomizedDataGrid from '../../../components/muigrid/CustomizedDataGrid';
import { remainderColumns } from '../../../components/muigrid/ColumnsData';
import "./app-view.css"



// ----------------------------------------------------------------------

export default function AppView() {
  const router = useRouter();
  const auth = useSelector((state) => state.auth);
  const { getDashboardInfo, getTransactionDashbord, getTransactionDataWeek, getDashboardFollowups, getDashboardProgress, getAssigneeRemainder, getBatchesNextUpcoming, getUpdateRemainder, getCurrentMonthBatches, } = useApiService();
  const [weeklyData, setWeeklyData] = useState({})
  const [load, setLoad] = useState(true);
  const [getTransaction, setGetTransaction] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [transactionHandling, setTransactionHangling] = useState(false);
  const [assigneeRemainder, setAssigneeRemainder] = useState([]);
  const [upcomingBatches, setUpcomingBatches] = useState([])
  const [currentMonth, setCurrentMonth] = useState([])
  const [progress, setProgress] = useState({
    crmProgress: [],
    courseEnquiryRatio: []

  });
  const [dashboardInfo, setDashboardInfo] = useState({
    todayEnqiryies: 0,
    todayFollowups: 0,
    totalCustomers: 0,
    totalJoinners: 0,
  });
  const [show, setShow] = useState(true);

  const getDashboard = useCallback(
    async (code) => {
      const response = await getDashboardInfo(code);
      setDashboardInfo(response);
      setLoad(false);
    },
    [getDashboardInfo]
  );

  const getTransactionData = useCallback(
    async () => {
      const response = await getTransactionDashbord();
      setGetTransaction(response);
      setLoad(false);
    },
    [getTransactionDashbord]
  );

  const getBatchesInfo = useCallback(
    async () => {
      const response = await getBatchesNextUpcoming();
      setUpcomingBatches(response);
      setLoad(false);
    },
    [getBatchesNextUpcoming]
  );

  const getCurrentMonth = useCallback(async () => {
    const response = await getCurrentMonthBatches();
    setCurrentMonth(response);
    setLoad(false);
  }, [getCurrentMonthBatches])

  const userRemainder = useCallback(
    async () => {
      const response = await getAssigneeRemainder(auth.user.uid);
      setAssigneeRemainder(response);
      setLoad(false);
    },
    [auth, getAssigneeRemainder]
  );

  const updateStatus = useCallback(async (id, newValue) => {
    const response = await getUpdateRemainder(id, newValue);
    console.log(response);
    if (response.status === "OK") {
      userRemainder();
    }
  }, [getUpdateRemainder, userRemainder])

  const remainderCol = remainderColumns(router, updateStatus);

  const getFollowups = useCallback(
    async () => {
      const response = await getDashboardFollowups();
      setFollowUps(response);
      setLoad(false);
    },
    [getDashboardFollowups]
  );

  const getProgress = useCallback(
    async () => {
      const response = await getDashboardProgress();
      setProgress(response);
      setLoad(false);
    },
    [getDashboardProgress]
  );

  const getWeeklyTransaction = useCallback(
    async () => {
      const response = await getTransactionDataWeek();
      setWeeklyData(response);
      setLoad(false);
      setTransactionHangling(true);
    },
    [getTransactionDataWeek]
  );


  useEffect(() => {
    if (load) {
      getFollowups()
      getDashboard();
      userRemainder();
      getCurrentMonth()
      getBatchesInfo();
      if (auth.user.roleCode === 'ADMIN') {
        getTransactionData();
        getWeeklyTransaction();
        getProgress();
      }
    }
    const interval = setInterval(() => {
      getFollowups();
      if (auth.user.roleCode === 'ADMIN') {
        getTransactionData();
        getWeeklyTransaction()
      }
    }, 30000);
    return () => {
      clearInterval(interval);
    };
  }, [load, getDashboard, getTransactionData, getWeeklyTransaction, auth, getFollowups, getProgress, userRemainder, getBatchesInfo,getCurrentMonth]);

  useEffect(() => {
    setTimeout(() => {
      setShow(false);
    }, 5000);
  })



  return (
    <Container >
      <Typography
        variant="h4"
        sx={{
          marginBottom: 3,
          opacity: show ? 1 : 0,
          transition: 'opacity 1s ease-in-out',
          height: show ? 'auto' : 0,
          overflow: 'hidden',
        }}
      >
        Hi, Welcome back 👋 {auth.user !== null ? auth.user.userName : ''}
      </Typography>

      <Grid container spacing={3} xs={12} >
        <div className='fourGrid' >

       
        <Grid 
          sx={{

            cursor: 'pointer',
            '&:hover #card': {
              transition: 'background-color 0.3s ease-in-out',
              boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
            },
            '& #iconimg': {
              transition: 'transform 0.6s ease-in-out',
            },
            '&:hover #iconimg': {
              transform: 'scale(1.2)',
            },
            '&:hover .app-widget-title': {
              color: '#1877F2',
              fontWeight: 'bold'
            }
          }}
        >
          <AppWidgetSummary id="card"
            title={<span className="app-widget-title">Enquiries</span>}
            onClick={() => { router.push(`enquiries`) }}
            total={dashboardInfo.todayEnqiryies}
            color="success"
            icon={<img alt="iconimg" id="iconimg" src="/assets/icons/glass/ic_glass_bag.png" />}
          />
        </Grid>

        <Grid 
          sx={{
            cursor: 'pointer',
            '&:hover #card': {
              transition: 'background-color 0.3s ease-in-out',
              boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)'
            },
            '& #iconimg': {
              transition: 'transform 0.6s ease-in-out',
            },
            '&:hover #iconimg': {
              transform: 'scale(1.2)',
            },
            '&:hover .app-widget-title': {
              color: '#1877F2',
              fontWeight: 'bold'
            }
          }}>
          <AppWidgetSummary id='card'
            title={<span className="app-widget-title">Followups</span>}
            onClick={() => { router.push(`followups`) }}
            total={dashboardInfo.todayFollowups}
            color="info"
            icon={<img alt="icon" id="iconimg" src="/assets/icons/glass/ic_glass_users.png" />}
          />
        </Grid>

        <Grid 
          sx={{
            cursor: 'pointer',
            '&:hover #card': {
              transition: 'background-color 0.3s ease-in-out',
              boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)'
            },
            '& #iconimg': {
              transition: 'transform 0.6s ease-in-out',
            },
            '&:hover #iconimg': {
              transform: 'scale(1.2)',
            },
            '&:hover .app-widget-title': {
              color: '#1877F2',
              fontWeight: 'bold'
            }
          }}>
          <AppWidgetSummary id='card'
            title={<span className="app-widget-title">Customers</span>}
            onClick={() => { router.push(`crm`) }}
            total={dashboardInfo.totalCustomers}
            color="warning"
            icon={<img alt="icon" id="iconimg" src="/assets/icons/glass/ic_glass_buy.png" />}
          />
        </Grid>

        <Grid 
          sx={{
            cursor: 'pointer',
            '&:hover #card': {
              transition: 'background-color 0.3s ease-in-out',
              boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.2)'
            },
            '& #iconimg': {
              transition: 'transform 0.6s ease-in-out',
            },
            '&:hover #iconimg': {
              transform: 'scale(1.2)',
            },
            '&:hover .app-widget-title': {
              color: '#1877F2',
              fontWeight: 'bold'
            }
          }}>
          <AppWidgetSummary id="card"
            title={<span className="app-widget-title">Joined</span>}
            onClick={() => { router.push(`crm`) }}
            total={dashboardInfo.totalJoinners}
            color="secondary"
            icon={<img alt="icon" id="iconimg" src="/assets/icons/glass/ic_glass_message.png" />}
          />
        </Grid>
        </div>

        <Grid
          sx={{
            backgroundColor: 'white',
            padding: '10px'
          }}
          item
          xs={12}
        >
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'start', alignItems: 'center' }}>
            <Typography variant="h6">Your Lead Reminders</Typography>
            <Badge
              variant="standard"
              badgeContent={assigneeRemainder.length} // Assuming priority is in row data
              color="error"
              sx={{
                mb: 0.5,
              }}
            />
          </Box>
          <Box sx={{ mt: 2 }}>
            <CustomizedDataGrid rows={assigneeRemainder} columns={remainderCol} />
          </Box>

        </Grid>

        <Grid style={{width:"100%"}}>
          <Typography variant="h6">Current Month Batches</Typography>
          <div className="fourSamllGrid">
            {currentMonth.length > 0 ? currentMonth.map((batch) => (
              <Grid key={batch} >
                <Card
                  onClick={() => { router.push(`/student/batches/${batch.id}`) }}
                  sx={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    p: 1, borderRadius: 0, boxShadow: '0px 0px 3px rgba(0, 0, 0, 0.2)',
                    "&:hover": {
                      cursor: 'pointer',
                      boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.2)'
                    }
                  }}>
                  <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'left', width: '70%' }}>
                    <h6 style={{ margin: 0, padding: 0, fontSize: 13,textwrap: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}} >{batch.title}</h6>
                    <p style={{ margin: 0, padding: 0, fontSize: 12 }}>{batch.scheduleTime}</p>
                  </div>
                  <div style={{ width: '30%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Tooltip title="Students" >
                      <Badge
                        color={batch.studentCount === 0 ? 'error' : batch.studentCount <= 10 ? 'warning' : 'success'}
                        variant="standard"
                        badgeContent={batch.studentCount === 0 ? 'No' : batch.studentCount}
                        sx={{ "& .MuiBadge-badge": { fontSize: "8px", padding: "4px 6px" } }}
                      />
                    </Tooltip>
                  </div>
                </Card>
              </Grid>
            )) : undefined}
          </div>
        </Grid>
        <Grid style={{width:"100%"}} >
          <Typography variant="h6">Upcomming Batches</Typography>
          <div className="fourSamllGrid">
            {upcomingBatches.length > 0 ? upcomingBatches.map((batch) => (
              <Grid key={batch} item xs={12} md={2.9} lg={2.9} >
                <Card
                  onClick={() => { router.push(`/student/batches/${batch.id}`) }}
                  sx={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    p: 1, borderRadius: 0, boxShadow: '0px 0px 3px rgba(0, 0, 0, 0.2)',
                    "&:hover": {
                      cursor: 'pointer',
                      boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.2)'
                    }
                  }}>
                  <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'left', width: '70%' }}>
                    <h6 style={{ margin: 0, padding: 0, fontSize: 13 }} >{batch.title}</h6>
                    <p style={{ margin: 0, padding: 0, fontSize: 12 }}>{batch.scheduleTime}</p>
                  </div>
                  <div style={{ width: '30%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Tooltip title="Students" >
                      <Badge
                        color={batch.studentCount === 0 ? 'error' : batch.studentCount <= 10 ? 'warning' : 'success'}
                        variant="standard"
                        badgeContent={batch.studentCount === 0 ? 'No' : batch.studentCount}
                        sx={{ "& .MuiBadge-badge": { fontSize: "8px", padding: "4px 6px" } }}
                      />
                    </Tooltip>
                  </div>
                </Card>
              </Grid>
            )) : undefined}
          </div>
        </Grid>
        {auth.user.roleCode === 'ADMIN' ?
          <div className='twoGrid'>
          <Grid item xs={12} md={6} lg={4} >
            <Typography variant="h6">Complete Transaction Overview</Typography>
            <Card sx={{ maxHeight: '400px', mt: 1 }}>
              <Grid item xs={12} md={12} lg={12} >
                <Card sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, borderRadius: 0 }}>
                  <IconButton >
                    <Iconify sx={{ color: 'orange' }} icon="mdi:hours-24" width={25} />
                  </IconButton>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, padding: 0, fontSize: 13 }}>Today Data</p>
                    <h4 style={{ margin: 0, padding: 0 }} >{getTransaction.today !== undefined ? getTransaction.today : 0}</h4>
                  </div>
                </Card>
              </Grid>
              <Grid item xs={12} md={12} lg={12}>
                <Card sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, borderRadius: 0 }}>
                  <IconButton  >
                    <Iconify sx={{ color: 'orange' }} icon="heroicons:calendar-days-16-solid" width={25} />
                  </IconButton>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, padding: 0, fontSize: 13 }}>Weekly Data</p>
                    <h4 style={{ margin: 0, padding: 0 }} >{getTransaction.week !== undefined ? getTransaction.week : 0}</h4>
                  </div>
                </Card>
              </Grid>
              <Grid item xs={12} md={12} lg={12}>
                <Card sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, borderRadius: 0 }}>
                  <IconButton  >
                    <Iconify sx={{ color: 'orange' }} icon="quill:snooze-month" width={25} />
                  </IconButton>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, padding: 0, fontSize: 13 }}>Monthly Data</p>
                    <h4 style={{ margin: 0, padding: 0 }} >{getTransaction.month !== undefined ? getTransaction.month : 0}</h4>
                  </div>
                </Card>
              </Grid>
              <Grid item xs={12} md={12} lg={12}>
                <Card sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1, borderRadius: 0 }}>
                  <IconButton  >
                    <Iconify sx={{ color: 'orange' }} icon="streamline:subscription-cashflow-solid" width={25} />
                  </IconButton>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, padding: 0, fontSize: 13 }}>Yearly Date</p>
                    <h4 style={{ margin: 0, padding: 0 }} >{getTransaction.year !== undefined ? getTransaction.year : 0}</h4>
                  </div>
                </Card>
              </Grid>
            </Card>
          </Grid>

            <Grid item xs={12} md={6} lg={8} >

              <BasicBars
                show={transactionHandling}
                date={weeklyData.listDates} amount={weeklyData.data}
              />
            </Grid> </div> : null}


        {auth.user.roleCode === "ADMIN" ? < div className='twoGrid'>
          <Grid item xs={12} md={6} lg={4}>
            <AppCurrentVisits
              title="CRM Progress"
              chart={{
                series: progress.crmProgress,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6} lg={8}>
            <AppConversionRates
              sx={{ minHeight: 490 }}
              title="Course Enquiry Ratio"
              subheader="Over all course enqiry ratio"
              chart={{
                series: progress.courseEnquiryRatio,
              }}
            />
          </Grid></div> : undefined}

        <Grid item sx={{width:"100dvw"}}>
          <AppNewsUpdate sx={{ minHeight: 490, position: 'relative', marginBottom: "20px" }}
            title="Followup Updates"
            list={followUps.map((followUp, index) => ({
              id: followUp.id,
              title: (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Link to={`/users/info/${followUp.uid}`} style={{ color: 'rgb(24, 119, 242)' }}>
                    {followUp.assigneeName}
                  </Link>
                  <Iconify icon="mdi:arrow-right-thin" sx={{ mx: 0.5 }} />
                  <Link to={`/crm/customer/${followUp.cid}`} style={{ color: 'rgb(255, 171, 0)' }}>
                    {followUp.customerName}
                  </Link>
                </div>
              ),
              description: followUp.fcontent,
              image: followUp.profile === null || followUp.profile === undefined || followUp.profile === "" ? '/assets/icons/glass/ic_glass_bag.png' : followUp.profile,
            }))}

          >
            {followUps.map((followUp) => (
              <Avatar
                key={followUp.id} alt="profile image"
                src={followUp.profile}>
                {!followUp.profile && followUp.assigneeName.charAt(0).toUpperCase()}
              </Avatar>
            ))}
          </AppNewsUpdate>
        </Grid>
      </Grid>
    </Container>
  );
}
