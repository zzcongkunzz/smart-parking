import {DataGrid} from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import {Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, TextField} from "@mui/material";
import Grid from "@mui/material/Grid2";
import React, {useEffect, useState} from "react";
import {useUserDeleteMutation, useUserGetQueryMutation} from "../../../Stores/Api/service";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {useFormik} from "formik";
import * as Yup from 'yup';
import {formatCurrency} from "../../../constants/Format";

export default function UserManagement() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // API
    const [getQueryApi, getQueryApiResult] = useUserGetQueryMutation();
    const [deleteApi, deleteApiResult] = useUserDeleteMutation();


    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    const [filter, setFilter] = React.useState({})
    const [paginationModel, setPaginationModel] = useState({page: 0, pageSize: 5});
    const {page, pageSize} = paginationModel;

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedId, setSelectedId] = useState(null); // Dùng để lưu ID của phần tử sẽ xóa

    const [totalItems, setTotalItems] = useState(0);

    const [rows, setRow] = useState([]);

    const columns = [
        {field: 'id', headerName: 'ID', maxWidth:300},
        {field: 'fullName', headerName: 'Họ và tên'},
        {field: 'userName', headerName: 'Tên đăng nhập', width: 130},
        {field: 'email', headerName: 'Email', width: 130},
        {field: 'cccd', headerName: 'Cccd', width: 130},
        {field: 'address', headerName: 'Địa chỉ', width: 130},
        {field: 'phoneNumber', headerName: 'SĐT', width: 130},
        {field: 'gender', headerName: 'Giới tính', width: 130,
            valueGetter: (params) => {
                return (Number(params) === 0 ? 'Nam' : 'Nữ')},
        },
        {field: 'balance', headerName: 'Số dư', width: 130,
            valueGetter: (params) => {
                return (formatCurrency(params))},
        },
        {
            field: 'details',
            headerName: 'Chi tiết',
            width: 150,
            renderCell: (params) => {
                // console.log(params);

                return (<Button
                    variant="contained"
                    color="success"
                    onClick={() => navigate(`/userManagementDetail?userId=${params.id}`)}
                >
                    Chi tiết
                </Button>)
            },
        },
        {
            field: 'edit',
            headerName: 'Chỉnh sửa',
            width: 150,
            renderCell: (params) => {
                // console.log(params);

                return (<Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/user/${params.id}`)}
                >
                    Chỉnh sửa
                </Button>)
            },
        },
        {
            field: 'delete',
            headerName: 'Xóa',
            width: 150,
            renderCell: (params) => {
                // console.log(params);

                return (<Button
                    variant="contained"
                    color="error"
                    onClick={() => handleOpenDialog(params.id)}
                >
                    Xóa
                </Button>)
            },
        },
    ];

    useEffect(() => {
        fetchGetQuery({
            pageIndex: page + 1,
            pageSize: pageSize,
            includeProperties: '',
            filter: filter,
            orderBy: '',
            sortDirection: '',
        });
    }, [paginationModel, filter]);

    const fetchGetQuery = async (parameters) => {
        await getQueryApi({
            parameters
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                const data = originalPromiseResult;
                if (data != null) {
                    setRow(data.items);
                    setTotalItems(Number(data.totalItem));
                }

            })
            .catch((ex) => {

            })
    }

    const fetchGeDelete= async (id) => {
        console.log(id);
        await deleteApi({
            id
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);
                const data = originalPromiseResult;
                if (data != null) {
                    const updatedRows = rows.filter(row => row.id !== id);
                    setRow(updatedRows)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa người dùng thành công.',
                        severityNotification: "success"
                    });
                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa người dùng thất bại.',
                        severityNotification: "error"
                    });
                }
            })
            .catch((ex) => {

            })
    }

    const formik = useFormik({
        initialValues: {
            Id: '',
            FullName: '',
            UserName: '',
            Cccd: '',
            PhoneNumber: '',
        },
        validationSchema: Yup.object({
            Id: Yup.string(),
            FullName: Yup.string(),
            UserName: Yup.string(),
            Cccd: Yup.string()
                .length(12, 'CCCD phải có 12 ký tự')
                .matches(/^[0-9]+$/, 'CCCD chỉ được chứa số')
                .nullable() // Cho phép giá trị null hoặc undefined
                .notRequired(),
            PhoneNumber: Yup.string()
                .matches(/^0\d{9}$/, 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0')
                .nullable()
                .notRequired(),
        }),
        onSubmit: (values) => {
            console.log('Form Values:', values);

            const filter = {};

            // Kiểm tra các thuộc tính của initialValues và thêm vào filter nếu không phải null hoặc ""
            Object.keys(values).forEach((key) => {
                if (values[key] != null && values[key] !== "") {
                    filter[key] = values[key];
                }
            });

            setFilter(filter)
        },
    });

    const handlePaginationChange = (newPaginationModel) => {
        setPaginationModel(newPaginationModel);
    };

    // Mở dialog
    const handleOpenDialog = (id) => {
        setSelectedId(id);
        setOpenDialog(true);
    };

    // Đóng dialog
    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedId(null);
    };

    // Xử lý khi người dùng xác nhận xóa
    const handleDelete = async () => {
        if (selectedId !== null) {
            // Thực hiện xóa phần tử từ API
            await fetchGeDelete(selectedId);
        }
        handleCloseDialog();
    };


    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }


    return (<>
        <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={2}>
                <Grid container size={"grow"} justifyContent={"space-between"} paddingRight={"10px"}>
                    <TextField
                        id="Id"
                        name="Id"
                        label="ID"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.Id}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.Id && Boolean(formik.errors.Id)}
                        helperText={formik.touched.Id && formik.errors.Id}
                    />
                    <TextField
                        id="FullName"
                        name="FullName"
                        label="Họ và Tên"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.FullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.FullName && Boolean(formik.errors.FullName)}
                        helperText={formik.touched.FullName && formik.errors.FullName}
                    />
                    <TextField
                        id="UserName"
                        name="UserName"
                        label="Tên đăng nhập"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.UserName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.UserName && Boolean(formik.errors.UserName)}
                        helperText={formik.touched.UserName && formik.errors.UserName}
                    />
                    <TextField
                        id="Cccd"
                        name="Cccd"
                        label="CCCD"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.Cccd}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.Cccd && Boolean(formik.errors.Cccd)}
                        helperText={formik.touched.Cccd && formik.errors.Cccd}
                    />
                    <TextField
                        id="PhoneNumber"
                        name="PhoneNumber"
                        label="SDT"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.PhoneNumber}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.PhoneNumber && Boolean(formik.errors.PhoneNumber)}
                        helperText={formik.touched.PhoneNumber && formik.errors.PhoneNumber}
                    />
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
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={() => navigate(`/user/null`)}
                        sx={{}}
                    >
                        Thêm mới
                    </Button>
                </Grid>
            </Grid>
        </form>

        <Paper sx={{height: 400, width: '100%', marginTop: '30px'}}>
            <DataGrid
                rows={rows}
                columns={columns}
                paginationMode="server"
                paginationModel={paginationModel}
                onPaginationModelChange={handlePaginationChange}
                pageSizeOptions={[5, 20, 50, 100]}
                rowCount={totalItems}
                // checkboxSelection
                loading={getQueryApiResult.isLoading}
                sx={{border: 0}}
            />
        </Paper>

        {/* Dialog xác nhận xóa */}
        <Dialog open={openDialog} onClose={handleCloseDialog}>
            <DialogTitle>Xác nhận xóa</DialogTitle>
            <DialogContent>
                Bạn chắc chắn muốn xóa phần tử có id: {selectedId}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseDialog} color="primary">
                    Hủy bỏ
                </Button>
                <Button onClick={handleDelete} color="secondary">
                    Xóa
                </Button>
            </DialogActions>
        </Dialog>

        {/*Thông báo*/}
        <Snackbar
            open={openNotification}
            autoHideDuration={3000}
            onClose={handleCloseNotification}
            anchorOrigin={{vertical: 'top', horizontal: 'center'}}
        >
            <Alert
                onClose={handleCloseNotification}
                severity={severityNotification}
                variant="filled"
                sx={{width: '100%'}}
            >
                {messageNotification}
            </Alert>
        </Snackbar>
    </>);
}