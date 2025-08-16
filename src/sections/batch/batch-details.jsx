import React, { useState } from "react";
import { Grid, Card, CardContent, Typography, List, ListItem, ListItemText, Avatar } from "@mui/material";

const students = [
    { id: 1, name: "Alice Johnson", report: "Excellent performance in Mathematics and Science.", avatar: "https://via.placeholder.com/40" },
    { id: 2, name: "Bob Smith", report: "Needs improvement in English and History.", avatar: "https://via.placeholder.com/40" },
    { id: 3, name: "Charlie Davis", report: "Great teamwork and leadership skills.", avatar: "https://via.placeholder.com/40" },
    { id: 4, name: "Diana Lee", report: "Consistent and hardworking student.", avatar: "https://via.placeholder.com/40" }
];

const overviewDetails = {
    id: "1234567890",
    courseCode: "CS101",
    courseName: "Computer Science Basics",
    title: "Intro to Programming",
    scheduleTime: "10:00 AM - 12:00 PM",
    startDate: "2025-03-01",
    syllabusId: 987654,
    syllabusName: "Fundamentals of Programming",
    endDate: "2025-06-01",
    trainerId: "T1001",
    trainerName: "John Doe",
    altTrainerId: "T1002",
    altTrainerName: "Jane Smith",
    courseProfile: "Beginner",
    reportingId: "R2001",
    reportingName: "Admin Team",
    classType: "Online",
    description: "A beginner-friendly introduction to programming concepts and logic.",
    progress: 75,
    status: "Ongoing",
    color: "#f8bbd0",
    branchCode: "B001",
    branchName: "Main Branch",
    hallNo: "H101",
    studentCount: 50
};

export default function BatchDetails() {
    const [selectedStudent, setSelectedStudent] = useState(students[0]);

    return (
        <Grid container spacing={2} padding={2}>
            {/* Left Large Card - Main Overview */}
            <Grid item xs={12} md={6}>
                <Card sx={{ height: "100%", backgroundColor: overviewDetails.color, color: "#880e4f", padding: 2 }}>
                    <CardContent>
                        <Typography variant="h4" gutterBottom>{overviewDetails.title}</Typography>
                        <Grid container spacing={2}>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    Scheduled Time
                                </Typography>
                                <Typography variant="body2">{overviewDetails.scheduleTime}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    Course
                                </Typography>
                                <Typography variant="body2">{overviewDetails.courseName}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    Class Type
                                </Typography>
                                <Typography variant="body2">{overviewDetails.classType}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    Branch
                                </Typography>
                                <Typography variant="body2">{overviewDetails.branchName}</Typography>
                            </Grid>
                            <Grid item xs={12}>
                                <Typography variant="body2">{overviewDetails.description}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    Start Date
                                </Typography>
                                <Typography variant="body2">{overviewDetails.startDate}</Typography>
                            </Grid>
                            <Grid item xs={6}>
                                <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                                    End Date
                                </Typography>
                                <Typography variant="body2">{overviewDetails.endDate}</Typography>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Grid>

            {/* Right 6 Small Cards */}
            <Grid item xs={12} md={6} container spacing={2}>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightgreen", color: "green" }}>
                        <CardContent>
                            <Typography variant="h6">Total Students</Typography>
                            <Typography variant="body2">{overviewDetails.studentCount===0?'No Students':overviewDetails.studentCount}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightblue", color: "blue" }}>
                        <CardContent>
                            <Typography variant="h6">Hall No</Typography>
                            <Typography variant="body2">{overviewDetails.hallNo===0?'No Scheduled':overviewDetails.hallNo}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightpink", color: "pink" }}>
                        <CardContent>
                            <Typography variant="h6">Trainer Name</Typography>
                            <Typography variant="body2">{overviewDetails.trainerName}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightblue", color: "blue" }}>
                        <CardContent>
                            <Typography variant="h6">Hall No</Typography>
                            <Typography variant="body2">{overviewDetails.hallNo===0?'No Scheduled':overviewDetails.hallNo}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightblue", color: "blue" }}>
                        <CardContent>
                            <Typography variant="h6">Hall No</Typography>
                            <Typography variant="body2">{overviewDetails.hallNo===0?'No Scheduled':overviewDetails.hallNo}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={6}>
                    <Card sx={{ backgroundColor: "lightblue", color: "blue" }}>
                        <CardContent>
                            <Typography variant="h6">Hall No</Typography>
                            <Typography variant="body2">{overviewDetails.hallNo===0?'No Scheduled':overviewDetails.hallNo}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Student List and Report */}
            <Grid item xs={12} md={6}>
                <Card>
                    <CardContent>
                        <Typography variant="h6">Student List</Typography>
                        <List>
                            {students.map((student) => (
                                <ListItem button key={student.id} onClick={() => setSelectedStudent(student)}>
                                    <Avatar src={student.avatar} sx={{ marginRight: 2 }} />
                                    <ListItemText primary={student.name} />
                                </ListItem>
                            ))}
                        </List>
                    </CardContent>
                </Card>
            </Grid>

            <Grid item xs={12} md={6}>
                <Card>
                    <CardContent>
                        <Typography variant="h6">Student Report</Typography>
                        <Typography variant="subtitle1">{selectedStudent.name}</Typography>
                        <Typography variant="body2">{selectedStudent.report}</Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}