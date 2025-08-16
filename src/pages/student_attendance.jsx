import { Helmet } from 'react-helmet-async';


import { StudentAttendanceView } from '../sections/student_attendance/view';

// ----------------------------------------------------------------------

export default function StatusPage() {
  return (
    <>
      <Helmet>
        <title> Student | Batch  </title>
      </Helmet>

      <StudentAttendanceView />
    </>
  );
}