import './UserManagement.css'
import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import {Box, Button, TextField} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React from "react";

const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Họ và tên'},
    { field: 'firstName', headerName: 'Tên đăng nhập', width: 130 },
    { field: '1', headerName: 'Số dư', width: 130 },
    { field: '2', headerName: 'Quyền', width: 130 },
    { field: '3', headerName: 'CCCD', width: 130 },
    { field: '4', headerName: 'SĐT', width: 130 },
    { field: '5', headerName: 'Email', width: 130 },
    { field: '6', headerName: 'Địa chỉ', width: 130 },
    { field: '7', headerName: 'Giới tính', width: 130 },
    {
        field: 'details',
        headerName: 'Chi tiết',
        width: 150,
        renderCell: (params) => (
            <Button
                variant="contained"
                color="success"
                // onClick={() => handleDelete(params.row)}
            >
                Chi tiết
            </Button>
        ),
    },
    {
        field: 'edit',
        headerName: 'Chỉnh sửa',
        width: 150,
        renderCell: (params) => (
            <Button
                variant="contained"
                color="primary"
                // onClick={() => handleEdit(params.row)}
            >
                Chỉnh sửa
            </Button>
        ),
    },
    {
        field: 'delete',
        headerName: 'Xóa',
        width: 150,
        renderCell: (params) => (
            <Button
                variant="contained"
                color="error"
                // onClick={() => handleDelete(params.row)}
            >
                Xóa
            </Button>
        ),
    },
];

const rows = [
    { id: 1, name: 'Đặng Thành Công', firstName: 'congdt', '1': 50000, '2': 'Admin', '3': '123456789', '4': '0987654321', '5': 'cong@example.com', '6': 'Hà Nội', '7': 'Nam' },
    { id: 2, name: 'Nguyễn Văn A', firstName: 'nguyenvana', '1': 10000, '2': 'User', '3': '987654321', '4': '0123456789', '5': 'nguyenvana@example.com', '6': 'TP.HCM', '7': 'Nam' },
    { id: 3, name: 'Trần Thị B', firstName: 'tranthib', '1': 30000, '2': 'User', '3': '1122334455', '4': '0999888777', '5': 'tranthib@example.com', '6': 'Đà Nẵng', '7': 'Nữ' },
    { id: 4, name: 'Lê Văn C', firstName: 'levanc', '1': 45000, '2': 'Admin', '3': '2233445566', '4': '0777888999', '5': 'levanc@example.com', '6': 'Hải Phòng', '7': 'Nam' },
    { id: 5, name: 'Phạm Thị D', firstName: 'phamthid', '1': 25000, '2': 'User', '3': '3344556677', '4': '0333444555', '5': 'phamthid@example.com', '6': 'Cần Thơ', '7': 'Nữ' },
    { id: 6, name: 'Võ Văn E', firstName: 'vovane', '1': 60000, '2': 'User', '3': '4455667788', '4': '0111222333', '5': 'vovane@example.com', '6': 'Vũng Tàu', '7': 'Nam' },
    { id: 7, name: 'Hoàng Thị F', firstName: 'hoangthif', '1': 80000, '2': 'Admin', '3': '5566778899', '4': '0888877665', '5': 'hoangthif@example.com', '6': 'Hà Nội', '7': 'Nữ' },
    { id: 8, name: 'Phan Văn G', firstName: 'phanvang', '1': 120000, '2': 'User', '3': '6677889900', '4': '0765554433', '5': 'phanvang@example.com', '6': 'Huế', '7': 'Nam' },
    { id: 9, name: 'Nguyễn Thị H', firstName: 'nguyenthih', '1': 90000, '2': 'Admin', '3': '7788990011', '4': '0444666777', '5': 'nguyenthih@example.com', '6': 'Nghệ An', '7': 'Nữ' },
    { id: 10, name: 'Đỗ Văn K', firstName: 'dovank', '1': 75000, '2': 'User', '3': '8899001122', '4': '0333555666', '5': 'dovank@example.com', '6': 'Quảng Nam', '7': 'Nam' }
];

const paginationModel = { page: 0, pageSize: 5 };

export default function UserManagement() {
    return (<>
        <Grid container spacing={2}
            sx={{}}
        >
            <Grid container size={"grow"} justifyContent={"space-between"} paddingRight={"10px"}>
                <TextField id="outlined-basic" label="ID" variant="filled" sx={{width: '23%'}} />
                <TextField id="outlined-basic" label="Họ và Tên" variant="filled" sx={{width: '23%'}} />
                <TextField id="outlined-basic" label="Tên đăng nhập" variant="filled" sx={{width: '23%'}} />
                <TextField id="outlined-basic" label="CCCD" variant="filled" sx={{width: '23%'}} />
                <TextField id="outlined-basic" label="SDT" variant="filled" sx={{width: '23%'}} />
            </Grid>
            <Grid size={2} container justifyContent="center" alignItems="center">
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{}}
                >
                    Tìm kiếm
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{}}
                >
                    Thêm mới
                </Button>
            </Grid>

        </Grid>
        <Paper sx={{ height: 400, width: '100%', marginTop: '30px' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{ pagination: { paginationModel } }}
                pageSizeOptions={[5, 10]}
                checkboxSelection
                sx={{ border: 0 }}
            />
        </Paper>
    </>);
}