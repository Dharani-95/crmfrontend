import DataTable from 'src/components/datatable/data-table';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import useApiService from 'src/services/api_services';
import { useRouter } from 'src/routes/hooks';
import Label from '../components/label';
import { useSnackbar } from '../components/snakbar';



export default function CertificateView() {
  const { getcertificate, updateCertificate } = useApiService();
  const [certificateData, setCertificateData] = useState([]);
  const [load, setLoad] = useState(true);
  const showSnackbar = useSnackbar();
  const router = useRouter();

  const getCert = useCallback(
    async () => {
      const response = await getcertificate();
      setCertificateData(response);
    },
    [getcertificate]
  );

  const updateStatus = async (params) => {
    if (!params.data || !params.newValue) return;
    const response = await updateCertificate(params.data.id, params.newValue);
    if (response) {
      getCert();
      showSnackbar({ message: response.message, severity: "success" });
    } else {
      showSnackbar({ message: response.message, severity: "error" });
    }
  };


  useEffect(() => {
    if (load) {
      getCert();
      setLoad(false);
    }
  }, [load, getCert]);

  const defaultColDef = useMemo(
    () => ({
      filter: 'agTextColumnFilter',
    }),
    []
  );

  const [columnDefsTab5] = useState([
    {
      id: '',
      field: 'S.no',
      valueGetter: 'node.rowIndex + 1',
      align: 'center',
      flex: 1,
      maxWidth: 100,
      filter: false,
    },
    {
      id: '',
      field: 'name',
      headerName: 'Name',
      flex: 1.5,
      cellRenderer: (params) => <Label
        sx={{ cursor: 'pointer' }}
        onClick={() => {
          console.log(params.data);
          if (params.data.cid) {
            router.push(`/crm/customer/${params.cid}`)
          }
        }}
        color="default">{params.value}</Label>,
    },
    {
      id: '',
      field: 'mobileNumber',
      headerName: 'Mobile Number',
      flex: 1.5,
    },
    {
      id: '',
      field: 'courseName',
      headerName: 'Course',
      flex: 1.2,
    },
    {
      id: '',
      field: 'batchTimings',
      headerName: 'Batch Timings',
      flex: 1.5,
    },
    {
      id: '',
      field: 'startDate',
      headerName: 'Start Date',
      flex: 1,
      cellRenderer: (params) => <Label color="success">{params.value}</Label>,
    },
    {
      id: '',
      field: 'endDate',
      headerName: 'End Date',
      flex: 1,
      cellRenderer: (params) => <Label color="error">{params.value}</Label>,
    },
    {
      id: '',
      field: 'projectTitle',
      headerName: 'Project Title',
      flex: 1,
    },
    {
      id: '',
      field: 'gitUrl',
      headerName: 'Git URL',
      flex: 1,
    },
    {
      id: '',
      field: 'projectUrl',
      headerName: 'Project URL',
      flex: 1,
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1.5,
      editable: true,
      cellEditor: 'agSelectCellEditor',
      cellEditorParams: {
        values: ['APPLY', 'PROGRESS', 'COMPLETED', 'DISPATCHED', 'REJECTED'],
      },
      onCellValueChanged: params => updateStatus(params),
      cellStyle: params => {
        switch (params.value) {
          case 'APPLY':
            return { backgroundColor: '#FFEB3B', color: '#000' }; // Yellow
          case 'PROGRESS':
            return { backgroundColor: '#2196F3', color: '#FFF' }; // Blue
          case 'COMPLETED':
            return { backgroundColor: '#4CAF50', color: '#FFF' }; // Green
          case 'DISPATCHED':
            return { backgroundColor: '#FF9800', color: '#FFF' }; // Orange
          case 'REJECTED':
            return { backgroundColor: '#F44336', color: '#FFF' }; // Red
          default:
            return {}; // Default styling
        }
      }
    }

  ]);

  return (
    <div style={{ margin: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', color: 'orange', margin: 8 }}>Certificate</h1>
      </div>
      <DataTable
        rowData={certificateData}
        defaultColDef={defaultColDef}
        columnDefs={columnDefsTab5}
        pagination
        paginationPageSize={10}
        paginationPageSizeOptions={[10, 20, 50]}
        domLayout="autoHeight"
      />
    </div>
  );
}