import {useDispatch} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import React, {useEffect, useState} from "react";
import {
    useParkingLotCreateMutation,
    useParkingLotGetQueryMutation,
    useParkingLotUpdateMutation, useVehicleTypeGetQueryMutation
} from "../../../../Stores/Api/service";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import {
    Alert,
    Button,
    FormControl,
    FormHelperText,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField
} from "@mui/material";
import {formatCurrency} from "../../../../constants/Format";

export default function ParkingLotEdit() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let {id} = useParams();
    id = id === 'null' ? null : id;

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;


    // API
    const [getQueryApi, getQueryApiResult] = useParkingLotGetQueryMutation();
    const [update, updateResult] = useParkingLotUpdateMutation();
    const [create, createResult] = useParkingLotCreateMutation();
    const [vehicleTypeGetQuery, vehicleTypeGetQueryResult] = useVehicleTypeGetQueryMutation();

    const [vehicleTypes, setVehicleTypes] = useState([]);
    const statusOptions = [
        {value: 0, label: 'Trống'},
        {value: 1, label: 'Đang sử dụng'},
    ];

    const formik = useFormik({
        initialValues: {
            parkingLotCode: '',
            vehicleTypeId: '',
            description: '',
            status: 0,
        },
        validationSchema: Yup.object({
            parkingLotCode: Yup.string().required(),
            vehicleTypeId: Yup.string().required(),
            status: Yup.number().required(),
            description: Yup.string(),
        }),
        onSubmit: (values) => {
            console.log('Form Values:', values);
            if (id == null) {
                fetchCreate(values);
            } else {
                fetchUpdate(values);
            }
        },
    });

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
        async function fetchData() {
            if (id != null && id !== undefined) {
                await getQueryApi({
                    parameters: {
                        pageIndex: 1,
                        pageSize: 1,
                        includeProperties: '',
                        filter: {
                            Id: id
                        },
                        orderBy: '',
                        sortDirection: '',
                    }
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log(originalPromiseResult);

                        // Gán lại giá trị cho formik
                        formik.setValues(Object.assign(originalPromiseResult.items[0], {}));

                    })
                    .catch((ex) => {

                    })
            }
        }

        fetchData();

    }, [id]);

    const fetchCreate = async (values) => {
        console.log(fetchCreate)
        await create({
            data: {
                ...values,
                isActive: true,
            }
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: 'Thêm mới thành công',
                    severityNotification: "success"
                });

                setTimeout(() => {
                    navigate(-1);
                }, 2000);

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Thêm mới thất bại.',
                    severityNotification: "error"
                });
            })
    }

    const fetchUpdate = async (values) => {
        console.log(values)
        await update({
            data: {
                ...values,
            }
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: 'Sửa dữ liệu thành công',
                    severityNotification: "success"
                });

                setTimeout(() => {
                    navigate(-1);
                }, 2000);

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Sửa dữ liệu thất bại.',
                    severityNotification: "error"
                });
            })
    }

    const handleAmountChange = (event, nameFielt) => {
        const inputValue = event.target.value.replace(/[^0-9]/g, '');
        if (inputValue == '') {
            formik.setFieldValue(nameFielt, null);
        } else {
            // Lọc ký tự không phải số
            const numericValue = inputValue ? parseInt(inputValue, 10) : 0; // Chuyển đổi thành số
            formik.setFieldValue(nameFielt, Number(numericValue)); // Cập nhật giá trị vào formik
        }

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
                <Grid container size={"grow"} justifyContent={"flex-start"} paddingRight={"10px"}>

                    {/* parkingLotCode Field */}
                    <TextField
                        id="parkingLotCode"
                        name="parkingLotCode"
                        label="Mã bãi đỗ xe"
                        variant="filled"
                         sx={{width: '24%'}}
                        value={formik.values.parkingLotCode}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.parkingLotCode && Boolean(formik.errors.parkingLotCode)}
                        helperText={formik.touched.parkingLotCode && formik.errors.parkingLotCode}
                    />

                    {/* vehicleTypeId Select */}
                    <FormControl
                         sx={{width: '24%'}}
                        error={formik.touched.vehicleTypeId && Boolean(formik.errors.vehicleTypeId)}
                    >
                        <InputLabel id="vehicleTypeId-label">Loại xe</InputLabel>
                        <Select
                            labelId="vehicleTypeId-label"
                            id="vehicleTypeId"
                            name="vehicleTypeId"
                            value={formik.values.vehicleTypeId}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            variant="filled"
                        >
                            {vehicleTypes.map((type) => (
                                <MenuItem key={type.id} value={type.id}>
                                    {type.vehicleTypeName}
                                </MenuItem>
                            ))}
                        </Select>
                        <FormHelperText>
                            {formik.touched.vehicleTypeId && formik.errors.vehicleTypeId}
                        </FormHelperText>
                    </FormControl>

                    {/* description Field */}
                    <TextField
                        id="description"
                        name="description"
                        label="Mô tả"
                        variant="filled"
                        sx={{width: '24%'}}
                        multiline
                        value={formik.values.description}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.description && Boolean(formik.errors.description)}
                        helperText={formik.touched.description && formik.errors.description}
                    />

                    {/* status Select */}
                    <FormControl
                        sx={{width: '24%'}}
                        error={formik.touched.status && Boolean(formik.errors.status)}
                    >
                        <InputLabel id="status-label">Trạng thái</InputLabel>
                        <Select
                            labelId="status-label"
                            id="status"
                            name="status"
                            variant="filled"
                            value={formik.values.status}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            disabled={true}
                        >
                            {statusOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </Select>
                        <FormHelperText>
                            {formik.touched.status && formik.errors.status}
                        </FormHelperText>
                    </FormControl>

                </Grid>
            </Grid>
            <Grid container spacing={3} justifyContent="center" alignItems="center" marginTop={5}>
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={() => navigate(-1)}
                    sx={{}}
                >
                    Hủy bỏ
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{}}
                >
                    Lưu dữ liệu
                </Button>
            </Grid>
        </form>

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