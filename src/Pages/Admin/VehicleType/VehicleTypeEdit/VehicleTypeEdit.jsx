import {useDispatch} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import React, {useEffect} from "react";
import {
    useVehicleTypeCreateMutation,
    useVehicleTypeGetQueryMutation,
    useVehicleTypeUpdateMutation
} from "../../../../Stores/Api/service";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import {Alert, Button, Snackbar, TextField} from "@mui/material";
import {formatCurrency} from "../../../../constants/Format";

export default function VehicleTypeEdit() {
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
    const [getQueryApi, getQueryApiResult] = useVehicleTypeGetQueryMutation();
    const [update, updateResult] = useVehicleTypeUpdateMutation();
    const [create, createResult] = useVehicleTypeCreateMutation();

    const formik = useFormik({
        initialValues: {
            vehicleTypeName: '', // Tên loại xe
            seatCount: '', // Số chỗ ngồi
            monthlyParkingFee: '', // Phí gửi xe tháng
            dailyParkingFee: '', // Phí gửi xe ngày
            nightParkingFee: '', // Phí gửi xe tối
            morningParkingFee: '', // Phí gửi xe sáng
        },
        validationSchema: Yup.object({
            vehicleTypeName: Yup.string()
                .required('Tên loại xe không được để trống'),
            seatCount: Yup.number()
                .typeError('Số chỗ ngồi phải là một số hợp lệ')
                .positive('Số chỗ ngồi phải lớn hơn 0')
                .required('Số chỗ ngồi không được để trống'),
            monthlyParkingFee: Yup.number()
                .typeError('Phí gửi xe tháng phải là một số hợp lệ')
                .min(0, 'Phí gửi xe tháng phải lớn hơn hoặc bằng 0')
                .required('Phí gửi xe tháng không được để trống'),
            dailyParkingFee: Yup.number()
                .typeError('Phí gửi xe ngày phải là một số hợp lệ')
                .min(0, 'Phí gửi xe ngày phải lớn hơn hoặc bằng 0')
                .required('Phí gửi xe ngày không được để trống'),
            nightParkingFee: Yup.number()
                .typeError('Phí gửi xe tối phải là một số hợp lệ')
                .min(0, 'Phí gửi xe tối phải lớn hơn hoặc bằng 0')
                .required('Phí gửi xe tối không được để trống'),
            morningParkingFee: Yup.number()
                .typeError('Phí gửi xe sáng phải là một số hợp lệ')
                .min(0, 'Phí gửi xe sáng phải lớn hơn hoặc bằng 0')
                .required('Phí gửi xe sáng không được để trống'),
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

                    <TextField
                        id="vehicleTypeName"
                        name="vehicleTypeName"
                        label="Tên loại xe"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={formik.values.vehicleTypeName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.vehicleTypeName && Boolean(formik.errors.vehicleTypeName)}
                        helperText={formik.touched.vehicleTypeName && formik.errors.vehicleTypeName}
                    />

                    <TextField
                        id="seatCount"
                        name="seatCount"
                        label="Số chỗ ngồi"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={formik.values.seatCount}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.seatCount && Boolean(formik.errors.seatCount)}
                        helperText={formik.touched.seatCount && formik.errors.seatCount}
                    />

                    <TextField
                        id="monthlyParkingFee"
                        name="monthlyParkingFee"
                        label="Phí gửi xe tháng"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={
                            formik.values.monthlyParkingFee != null && formik.values.monthlyParkingFee !== ''
                                ? formatCurrency(formik.values.monthlyParkingFee)
                                : formik.values.monthlyParkingFee
                        }
                        onChange={(e) => {
                            handleAmountChange(e, 'monthlyParkingFee')
                        }}
                        onBlur={formik.handleBlur}
                        error={formik.touched.monthlyParkingFee && Boolean(formik.errors.monthlyParkingFee)}
                        helperText={formik.touched.monthlyParkingFee && formik.errors.monthlyParkingFee}
                    />

                    <TextField
                        id="dailyParkingFee"
                        name="dailyParkingFee"
                        label="Phí gửi xe ngày"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={
                            formik.values.dailyParkingFee != null && formik.values.dailyParkingFee !== ''
                                ? formatCurrency(formik.values.dailyParkingFee)
                                : formik.values.dailyParkingFee
                        }
                        onChange={(e) => {
                            handleAmountChange(e, 'dailyParkingFee')
                        }}
                        onBlur={formik.handleBlur}
                        error={formik.touched.dailyParkingFee && Boolean(formik.errors.dailyParkingFee)}
                        helperText={formik.touched.dailyParkingFee && formik.errors.dailyParkingFee}
                    />

                    <TextField
                        id="nightParkingFee"
                        name="nightParkingFee"
                        label="Phí gửi xe tối"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={
                            formik.values.nightParkingFee != null && formik.values.nightParkingFee !== ''
                                ? formatCurrency(formik.values.nightParkingFee)
                                : formik.values.nightParkingFee
                        }
                        onChange={(e) => {
                            handleAmountChange(e, 'nightParkingFee')
                        }}
                        onBlur={formik.handleBlur}
                        error={formik.touched.nightParkingFee && Boolean(formik.errors.nightParkingFee)}
                        helperText={formik.touched.nightParkingFee && formik.errors.nightParkingFee}
                    />

                    <TextField
                        id="morningParkingFee"
                        name="morningParkingFee"
                        label="Phí gửi xe sáng"
                        variant="filled"
                        sx={{width: '24%'}}
                        value={
                            formik.values.morningParkingFee != null && formik.values.morningParkingFee !== ''
                                ? formatCurrency(formik.values.morningParkingFee)
                                : formik.values.morningParkingFee
                        }
                        onChange={(e) => {
                            handleAmountChange(e, 'morningParkingFee')
                        }}
                        onBlur={formik.handleBlur}
                        error={formik.touched.morningParkingFee && Boolean(formik.errors.morningParkingFee)}
                        helperText={formik.touched.morningParkingFee && formik.errors.morningParkingFee}
                    />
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