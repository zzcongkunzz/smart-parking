import {useDispatch} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import {useVehicleTypeDeleteMutation, useVehicleTypeGetQueryMutation} from "../../../Stores/Api/service";
import React, {useEffect, useState} from "react";
import {formatCurrency} from "../../../constants/Format";
import {Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Snackbar, TextField} from "@mui/material";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import Paper from "@mui/material/Paper";
import {DataGrid} from "@mui/x-data-grid";

export default function VehicleType() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // API
    const [getQueryApi, getQueryApiResult] = useVehicleTypeGetQueryMutation();
    const [deleteApi, deleteApiResult] = useVehicleTypeDeleteMutation();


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
        {field: 'id', headerName: 'ID', width: 300},
        {
            field: 'vehicleTypeName', headerName: 'Tên loại xe', width: 200,
        },
        {
            field: 'seatCount', headerName: 'Số chỗ ngồi', width: 150,
        },
        {
            field: 'morningParkingFee', headerName: 'Tiền vé sáng', width: 150,
            valueGetter: (params) => {
                return (formatCurrency(params))
            },
        },
        {
            field: 'nightParkingFee', headerName: 'Tiền vé tối', width: 150,
            valueGetter: (params) => {
                return (formatCurrency(params))
            },
        },
        {
            field: 'dailyParkingFee', headerName: 'Tiền vé ngày', width: 150,
            valueGetter: (params) => {
                return (formatCurrency(params))
            },
        },
        {
            field: 'monthlyParkingFee', headerName: 'Tiền vé tháng', width: 150,
            valueGetter: (params) => {
                return (formatCurrency(params))
            },
        },
        {
            field: 'edit',
            headerName: 'Chỉnh sửa',
            width: 150,
            renderCell: (params) => {
                return (<Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/VehicleType/${params.id}`)}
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
            orderBy: 'SeatCount',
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

    const fetchGeDelete = async (id) => {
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
                        messageNotification: 'Xóa thành công.',
                        severityNotification: "success"
                    });
                } else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Xóa thất bại.',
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
            VehicleTypeName: '',
            SeatCount: null,
        },
        validationSchema: Yup.object({
            Id: Yup.string(),
            VehicleTypeName: Yup.string(),
            SeatCount: Yup.number()
                .typeError('Số chỗ ngồi là một số hợp lệ')
                .positive('Số chỗ ngồi phải lớn hơn 0')
                .nullable(),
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

            console.log("filter", filter);
            setFilter(filter);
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
                        sx={{ width: '23%'}}
                        value={formik.values.Id}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.Id && Boolean(formik.errors.Id)}
                        helperText={formik.touched.Id && formik.errors.Id}
                    />

                    <TextField
                        id="VehicleTypeName"
                        name="VehicleTypeName"
                        label="Vehicle Type Name"
                        variant="filled"
                        sx={{ width: '23%'}}
                        value={formik.values.VehicleTypeName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.VehicleTypeName && Boolean(formik.errors.VehicleTypeName)}
                        helperText={formik.touched.VehicleTypeName && formik.errors.VehicleTypeName}
                    />

                    <TextField
                        id="SeatCount"
                        name="SeatCount"
                        label="Seat Count"
                        variant="filled"
                        type="number"
                        sx={{ width: '23%'}}
                        value={formik.values.SeatCount || ''}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.SeatCount && Boolean(formik.errors.SeatCount)}
                        helperText={formik.touched.SeatCount && formik.errors.SeatCount}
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
                        onClick={() => navigate(`/VehicleType/null`)}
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
    </>)
}