import * as React from 'react';
import PropTypes from 'prop-types';
import { BarChart } from '@mui/x-charts/BarChart';
import { Card, CardHeader } from '@mui/material';


export default function BasicBars({ date, amount, show }) {
  return (
    <Card sx={{ textAlign: 'center' }}>
      <CardHeader title='Weekly Transaction' subheader='Report' />

      <BarChart
        xAxis={[{
          scaleType: 'band', data: show ? date : [], tick: {
            angle: 30, // Rotate labels by -45 degrees
            textAnchor: 'end', // Adjust text alignment
          },
        }]}

        series={[{ data: show ? amount : [] }]}
        height={200}
        barLabel="value"
        sx={{ ml: "2%", p: "2%", width: "150%" }}

      />
    </Card>
  );
}
BasicBars.propTypes = {
  date: PropTypes.any,
  amount: PropTypes.any,
  show: PropTypes.any,
}