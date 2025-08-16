import React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { useMediaQuery } from '@mui/system';
import PropTypes from 'prop-types';

const ServerSideMUIGrid = ({rows,columns,pageSize,totalRows,onPageChange,onPageSizeChange,page, ...props}) =>{ 
    const is4KScreen = useMediaQuery('(min-width:3840px)'); // 4K screen width
   return (
    <div style={{ height: is4KScreen ? '85vh' : '75vh', width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        pageSize={pageSize}
        rowCount={totalRows}
        paginationMode="server"
        pageSizeOptions={[10, 20, 50, 100]}
        onPageChange={(newPage) => {onPageChange(newPage)}}
        onPageSizeChange={(newPageSize) => onPageSizeChange(newPageSize)}
        pagination
        page={page}
        loading={rows.length === 0}
      />
    </div>
  )
};


ServerSideMUIGrid.propTypes = {
   rows:PropTypes.array,
   columns:PropTypes.array,
   pageSize:PropTypes.number,
   totalRows:PropTypes.number,
   onPageChange:PropTypes.any,
   onPageSizeChange:PropTypes.any,
   page:PropTypes.number
  };

export default ServerSideMUIGrid;