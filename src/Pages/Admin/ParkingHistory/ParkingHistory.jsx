import {useDispatch} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import {
    useParkingHistoryDeleteMutation,
    useParkingHistoryGetQueryMutation,
    useParkingTicketDeleteMutation,
    useParkingTicketGetQueryMutation,
    useVehicleTypeGetQueryMutation
} from "../../../Stores/Api/service";
import React, {useEffect, useState} from "react";
import {formatCurrency, formatTime, getParkingTicketType, getPaymentMethodType} from "../../../constants/Format";
import {
    Alert,
    Button,
    Dialog, DialogActions, DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select, Snackbar,
    TextField
} from "@mui/material";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import {ParkingTicketType} from "../../../constants/ParkingTicketType";
import Paper from "@mui/material/Paper";
import {DataGrid} from "@mui/x-data-grid";
import {PaymentMethod} from "../../../constants/PaymentMethod";

export default function ParkingHistory(){
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // API
    const [getQueryApi, getQueryApiResult] = useParkingHistoryGetQueryMutation();
    const [deleteApi, deleteApiResult] = useParkingHistoryDeleteMutation();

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
            field: 'userName', headerName: 'Tên tài khoản', width: 200,
            renderCell: (params) => params.row.user?.fullName || '',
        },
        {
            field: 'parkingLotCode', headerName: 'Mã bãi đỗ', width: 200,
        },
        {
            field: 'parkingTicketType', headerName: 'Loại vé xe', width: 200,
            valueGetter: (params) => {
                return (getParkingTicketType(params))
            },
        },
        {
            field: 'parkingSpot', headerName: 'Vị trí đỗ', width: 150,
        },
        {
            field: 'licensePlate', headerName: 'Biển số xe', width: 150,
        },
        {
            field: 'vehicleColor', headerName: 'màu xe', width: 150,
        },
        {
            field: 'entryTime', headerName: 'Thời gian vào', width: 150,
            valueGetter: (params) => {
                return (formatTime(params))
            },
        },
        {
            field: 'exitTime', headerName: 'Thời gian ra', width: 150,
            valueGetter: (params) => {
                return (formatTime(params))
            },
        },
        {
            field: 'paymentMethod', headerName: 'Phương thức thanh toán', width: 150,
            valueGetter: (params) => {
                return (getPaymentMethodType(params))
            },
        },
        {
            field: 'parkingFee', headerName: 'Phí đỗ xe', width: 150,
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
                    onClick={() => navigate(`/ParkingTicket/${params.id}`)}
                    disabled={true}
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
                    disabled={true}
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
            includeProperties: 'User',
            filter: filter,
            orderBy: 'ExitTime',
            sortDirection: 'DESC',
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
            ParkingLotCode: '',
            LicensePlate: '',
            ParkingTicketType: '',
            PaymentMethod: '',
        },
        validationSchema: Yup.object({
            Id: Yup.string(),
            ParkingLotCode: Yup.string(),
            LicensePlate: Yup.string(),
            ParkingTicketType: Yup.number(),
            PaymentMethod: Yup.number(),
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
                    {/* ID Field */}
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

                    {/* ParkingLotCode Field */}
                    <TextField
                        id="ParkingLotCode"
                        name="ParkingLotCode"
                        label="Mã bãi đỗ xe"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.ParkingLotCode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.ParkingLotCode && Boolean(formik.errors.ParkingLotCode)}
                        helperText={formik.touched.ParkingLotCode && formik.errors.ParkingLotCode}
                    />

                    {/* ParkingTicketType Select */}
                    <FormControl
                        sx={{width: '23%'}}
                        error={formik.touched.ParkingTicketType && Boolean(formik.errors.ParkingTicketType)}
                    >
                        <InputLabel id="ParkingTicketType-label">Loại vé xe</InputLabel>
                        <Select
                            labelId="ParkingTicketType-label"
                            id="ParkingTicketType"
                            name="ParkingTicketType"
                            variant="filled"
                            value={formik.values.ParkingTicketType}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(ParkingTicketType).map((type) => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={''} value={''}>{'Xóa lựa chọn'}</MenuItem>
                        </Select>
                        <FormHelperText>
                            {formik.touched.ParkingTicketType && formik.errors.ParkingTicketType}
                        </FormHelperText>
                    </FormControl>

                    {/* LicensePlate Field */}
                    <TextField
                        id="LicensePlate"
                        name="LicensePlate"
                        label="Biển số xe"
                        variant="filled"
                        sx={{width: '23%'}}
                        value={formik.values.LicensePlate}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.LicensePlate && Boolean(formik.errors.LicensePlate)}
                        helperText={formik.touched.LicensePlate && formik.errors.LicensePlate}
                    />

                    {/* PaymentMethod Select */}
                    <FormControl
                        sx={{width: '23%'}}
                        error={formik.touched.PaymentMethod && Boolean(formik.errors.PaymentMethod)}
                    >
                        <InputLabel id="PaymentMethod-label">Loại vé xe</InputLabel>
                        <Select
                            labelId="PaymentMethod-label"
                            id="PaymentMethod"
                            name="PaymentMethod"
                            variant="filled"
                            value={formik.values.PaymentMethod}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(PaymentMethod).map((type) => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={''} value={''}>{'Xóa lựa chọn'}</MenuItem>
                        </Select>
                        <FormHelperText>
                            {formik.touched.PaymentMethod && formik.errors.PaymentMethod}
                        </FormHelperText>
                    </FormControl>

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
                        onClick={() => navigate(`/ParkingTicket/null`)}
                        sx={{}}
                        disabled={true}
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