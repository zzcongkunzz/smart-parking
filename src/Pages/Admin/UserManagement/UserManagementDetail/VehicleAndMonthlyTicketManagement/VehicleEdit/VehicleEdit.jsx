import {useFormik} from "formik";
import * as Yup from 'yup';
import {
    Alert,
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField,
    Typography
} from "@mui/material";
import React, {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {
    useVehicleCreateMutation,
    useVehicleGetQueryMutation,
    useVehicleTypeGetQueryMutation,
    useVehicleUpdateMutation
} from "../../../../../../Stores/Api/service";
import VehicleInformation from "../../../../../Customer/CustomerHome/VehicleInformation/VehicleInformation";

export default function VehicleEdit() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);

    const reduxUserId = useSelector((state) => state.storeReducer.user.id);
    let userId = queryParams.get('userId') ?? reduxUserId;

    let {id} = useParams();
    id = id === 'null' ? null : id;

    // API
    const [vehicleCreate, vehicleCreateResult] = useVehicleCreateMutation();
    const [vehicleUpdate, vehicleUpdateResult] = useVehicleUpdateMutation();
    const [vehicleGetQuery, vehicleGetQueryResult] = useVehicleGetQueryMutation();
    const [vehicleTypeGetQuery, vehicleTypeGetQueryResult] = useVehicleTypeGetQueryMutation();

    const [vehicleTypes, setVehicleTypes] = useState([]);

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    //Lấy ra loại xe
    useEffect(() => {
        async function fetchVehicleTypeGetQuery() {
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
        }

        fetchVehicleTypeGetQuery();
    }, []);

    //Lấy ra thông tin xe nêu là chỉnh sửa
    useEffect(() => {
        async function fetchVehicleGetQuery() {
            if (id != null && id !== undefined) {
                await vehicleGetQuery({
                    parameters: {
                        pageIndex: 1,
                        pageSize: 100,
                        includeProperties: '',
                        filter: {
                            Id: id
                        },
                        orderBy: '',
                        sortDirection: '',
                    }
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log("VehicleInformationEdit", originalPromiseResult.items[0]);

                        const data = originalPromiseResult.items[0];

                        const newValues = {
                            id: data.id !== null ? data.id : formik.initialValues.id,
                            vehicleTypeId: data.vehicleTypeId !== null ? data.vehicleTypeId : formik.initialValues.vehicleTypeId,
                            vehicleName: data.vehicleName !== null ? data.vehicleName : formik.initialValues.vehicleName,
                            licensePlate: data.licensePlate !== null ? data.licensePlate : formik.initialValues.licensePlate,
                            color: data.color !== null ? data.color : formik.initialValues.color,
                        };

                        // Gán lại giá trị cho formik
                        formik.setValues(newValues);

                    })
                    .catch((ex) => {

                    })
            }
        }

        fetchVehicleGetQuery();
    }, []);

    const formik = useFormik({
        initialValues: {
            id: null,
            vehicleTypeId: '',
            vehicleName: '',
            licensePlate: '',
            color: '',
        },
        validationSchema: Yup.object({
            vehicleTypeId: Yup.string().required('Vui lòng chọn loại phương tiện'),
            vehicleName: Yup.string().required('Vui lòng nhập tên phương tiện'),
            licensePlate: Yup.string()
                // .matches(/^[A-Z0-9-]+$/, 'Biển số xe không hợp lệ')
                .required('Vui lòng nhập biển số xe'),
            color: Yup.string(),
        }),
        onSubmit: (values) => {
            console.log('Form values:', values);
            // Thực hiện xử lý gửi form ở đây, ví dụ như gọi API để đăng ký xe
            handleUpdateOrCreate(values);
        },
    });

    const handleUpdateOrCreate = async (values) => {
        if (id != null && id !== undefined) {
            await fetchUpdate(values);
        }
        else {
            await fetchCreate(values)
        }
    }

    async function fetchUpdate(values) {
        await vehicleUpdate({
            data: {
                ...values,
                userId: userId,
                isActive: true,
            }
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                if(originalPromiseResult != null){
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Cập nhật thông tin thành công',
                        severityNotification: "success"
                    });

                    setTimeout(() => {
                        navigate(-1);
                    }, 1000);

                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Cập nhật thông tin thất bại do biển số xe đã tồn tại.',
                        severityNotification: "error"
                    });
                }



            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Biển số xe đã tồn tại.',
                    severityNotification: "error"
                });
            })
    }

    async function fetchCreate(values) {
        await vehicleCreate({
            data: {
                ...values,
                userId: userId,
                isActive: true,
            }
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                if(originalPromiseResult != null){
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Thêm mới thành công',
                        severityNotification: "success"
                    });

                    setTimeout(() => {
                        navigate(-1);
                    }, 1000);
                }
                else {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Thêm mới thất bại do biển số xe đã tồn tại.',
                        severityNotification: "error"
                    });
                }

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Thêm mới thất bại do biển số xe đã tồn tại.',
                    severityNotification: "error"
                });
            })
    }


    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (<>
        <Box
            component="form"
            onSubmit={formik.handleSubmit}
            sx={{
                maxWidth: 700,
                margin: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
            }}
        >
            <FormControl fullWidth>
                <InputLabel>Loại phương tiện</InputLabel>
                <Select
                    name="vehicleTypeId"
                    label="Loại phương tiện"
                    value={formik.values.vehicleTypeId}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    variant="filled"
                    error={formik.touched.vehicleTypeId && Boolean(formik.errors.vehicleTypeId)}

                >
                    {vehicleTypes.map((type) => (
                        <MenuItem key={type.id} value={type.id}>
                            {type.vehicleTypeName}
                        </MenuItem>
                    ))}
                </Select>
                {formik.touched.vehicleTypeId && formik.errors.vehicleTypeId ? (
                    <Typography color="error" variant="caption">
                        {formik.errors.vehicleTypeId}
                    </Typography>
                ) : null}
            </FormControl>

            <TextField
                fullWidth
                label="Tên phương tiện"
                name="vehicleName"
                value={formik.values.vehicleName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.vehicleName && Boolean(formik.errors.vehicleName)}
                helperText={formik.touched.vehicleName && formik.errors.vehicleName}
                variant="filled"

            />

            <TextField
                fullWidth
                label="Biển số xe"
                name="licensePlate"
                value={formik.values.licensePlate}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.licensePlate && Boolean(formik.errors.licensePlate)}
                helperText={formik.touched.licensePlate && formik.errors.licensePlate}
                variant="filled"

            />

            <TextField
                fullWidth
                label="Màu xe"
                name="color"
                value={formik.values.color}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.color && Boolean(formik.errors.color)}
                helperText={formik.touched.color && formik.errors.color}
                variant="filled"

            />
            <Button
                variant="contained"
                color="primary"
                fullWidth
                sx={{marginTop: 2}}
                onClick={() => {
                    navigate(-1);
                }}
            >
                Hủy bỏ
            </Button>
            <Button type="submit" variant="contained" color="primary" fullWidth>
                Lưu dữ liệu
            </Button>
        </Box>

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