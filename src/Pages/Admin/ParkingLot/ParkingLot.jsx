import {useDispatch} from "react-redux";
import {useLocation, useNavigate} from "react-router-dom";
import {
    useParkingLotDeleteMutation,
    useParkingLotGetQueryMutation,
    useVehicleTypeGetQueryMutation
} from "../../../Stores/Api/service";
import React, {useEffect, useState} from "react";
import {
    Alert,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField
} from "@mui/material";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import Paper from "@mui/material/Paper";
import {DataGrid} from "@mui/x-data-grid";

export default function ParkingLot() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();

    // API
    const [getQueryApi, getQueryApiResult] = useParkingLotGetQueryMutation();
    const [deleteApi, deleteApiResult] = useParkingLotDeleteMutation();
    const [vehicleTypeGetQuery, vehicleTypeGetQueryResult] = useVehicleTypeGetQueryMutation();


    const [vehicleTypes, setVehicleTypes] = useState([]);

    const statusOptions = [
        {value: 0, label: 'Trống'},
        {value: 1, label: 'Đang sử dụng'},
    ];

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
            field: 'parkingLotCode', headerName: 'Mã bãi đỗ', width: 200,
        },
        {
            field: 'vehicleTypeName', headerName: 'Tên loại xe', width: 200,
            renderCell: (params) => params.row.vehicleType?.vehicleTypeName || '',
        },
        {
            field: 'description', headerName: 'Ghi chú', width: 150,
        },
        {
            field: 'status', headerName: 'Trạng thái', width: 150,
            renderCell: (params) => {
                const status = params.row.status;
                const label = status === 0 ? 'Trống' : 'Đang sử dụng';
                return (status === 0 ?
                        <center><Chip label={label} color="success" variant="outlined"/></center>  :
                        <center><Chip label={label} color="warning" variant="outlined"/></center>
                )
            },
        },
        {
            field: 'edit',
            headerName: 'Chỉnh sửa',
            width: 150,
            renderCell: (params) => {
                const status = params.row.status;
                return (<Button
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/ParkingLot/${params.id}`)}
                    disabled={status}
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
                const status = params.row.status;
                return (<Button
                    variant="contained"
                    color="error"
                    onClick={() => handleOpenDialog(params.id)}
                    disabled={status}
                >
                    Xóa
                </Button>)
            },
        },
    ];

    //Lấy ra danh sách các loại xe
    useEffect(() => {
        const fetchData = async () => {
            await vehicleTypeGetQuery({
                parameters: {
                    pageIndex: 1,
                    pageSize: 100,
                    includeProperties: '',
                    filter: {},
                    orderBy: '',
                    sortDirection: '',
                }
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log("VehicleTypes", originalPromiseResult.items);
                    setVehicleTypes(originalPromiseResult.items)
                })
                .catch((ex) => {

                })
        };

        fetchData();


    }, []);

    useEffect(() => {
        fetchGetQuery({
            pageIndex: page + 1,
            pageSize: pageSize,
            includeProperties: 'VehicleType',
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
            VehicleTypeId: '',
            Status: '',
        },
        validationSchema: Yup.object({
            Id: Yup.string(),
            ParkingLotCode: Yup.string(),
            VehicleTypeId: Yup.string(),
            Status: Yup.number(),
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

                    {/* VehicleTypeId Select */}
                    <FormControl
                        sx={{width: '23%'}}
                        error={formik.touched.VehicleTypeId && Boolean(formik.errors.VehicleTypeId)}
                    >
                        <InputLabel id="VehicleTypeId-label">Loại xe</InputLabel>
                        <Select
                            labelId="VehicleTypeId-label"
                            id="VehicleTypeId"
                            name="VehicleTypeId"
                            variant="filled"
                            value={formik.values.VehicleTypeId}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {vehicleTypes.map((type) => (
                                <MenuItem key={type.id} value={type.id}>
                                    {type.vehicleTypeName}
                                </MenuItem>
                            ))}
                            <MenuItem key={''} value={''}>{'Xóa lựa chọn'}</MenuItem>
                        </Select>
                        <FormHelperText>
                            {formik.touched.VehicleTypeId && formik.errors.VehicleTypeId}
                        </FormHelperText>
                    </FormControl>

                    {/* Status Select */}
                    <FormControl
                        sx={{width: '23%'}}
                        error={formik.touched.Status && Boolean(formik.errors.Status)}
                    >
                        <InputLabel id="Status-label">Trạng thái</InputLabel>
                        <Select
                            labelId="Status-label"
                            id="Status"
                            name="Status"
                            variant="filled"
                            value={formik.values.Status}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {statusOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={''} value={''}>{'Xóa lựa chọn'}</MenuItem>
                        </Select>
                        <FormHelperText>
                            {formik.touched.Status && formik.errors.Status}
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
                        onClick={() => navigate(`/ParkingLot/null`)}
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