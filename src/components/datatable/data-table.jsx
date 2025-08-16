import PropTypes from 'prop-types';
import { AgGridReact } from 'ag-grid-react';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import { useMediaQuery } from '@mui/system';
import { useMemo } from 'react';

const DataTable = ({ gridRef, rowData, columnDefs, onGridReady, quickFilterText, refreshTable, onPaginationChanged, onFirstDataRendered, pagers, onCellValueChange, detailCellRenderer, onFilterChanged, ...dataProp }) => {
  const is4KScreen = useMediaQuery('(min-width: 1440px)');
  const defaultColDef = useMemo(
    () => ({
      filter: 'agTextColumnFilter',  // Text-based filtering
      sortable: true,  // Allow sorting
      resizable: true, // Allow resizing
      suppressMovable: true, // Prevent column dragging
      suppressMenu: true, // Hide menu (improves performance)
      suppressSizeToFit: true, // Avoid size recalculation for better efficiency
    }),
    []
  );
  

  const True = true;


  return (
    <div>
      <div
        className='ag-theme-quartz'
        style={{
          height: is4KScreen ? '85vh' : '75vh',
        }}
      >
        <AgGridReact
          ref={gridRef}
          quickFilterText={quickFilterText}
          rowData={rowData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          refreshTable={refreshTable}
          onCellValueChanged={onCellValueChange}
          rowHeight={40}
          onGridReady={onGridReady}
          pagination={pagers === "noPagination" ? false : True}
          pivotPanelShow='always'
          paginationPageSize={is4KScreen ? 25 : 10}
          paginationPageSizeSelector={is4KScreen ? [25, 50, 75] : [10, 25, 50]}
          onPaginationChanged={onPaginationChanged}
          onFirstDataRendered={onFirstDataRendered}
          tooltipShowDelay={0}
          onFilterChanged={onFilterChanged}
          masterDetail='true'
          suppressScrollOnNewData='true'
          detailCellRenderer={detailCellRenderer}
        />
      </div>
    </div>
  );
};

DataTable.propTypes = {
  quickFilterText: PropTypes.any,
  rowData: PropTypes.array,
  columnDefs: PropTypes.array,
  onGridReady: PropTypes.any,
  refreshTable: PropTypes.any,
  onPaginationChanged: PropTypes.any,
  pagers: PropTypes.any,
  onFirstDataRendered: PropTypes.any,
  onCellValueChange: PropTypes.any,
  detailCellRenderer: PropTypes.any,
  onFilterChanged: PropTypes.any,
  gridRef: PropTypes.any,
};

export default DataTable;
