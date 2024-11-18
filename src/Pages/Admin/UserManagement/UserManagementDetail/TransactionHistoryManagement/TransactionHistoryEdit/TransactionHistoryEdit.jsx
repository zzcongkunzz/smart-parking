import {useDispatch, useSelector} from "react-redux";
import {useNavigate, useParams} from "react-router-dom";
import React, {useEffect} from "react";
import {
    useTransactionHistoryCreateMutation,
    useTransactionHistoryGetQueryMutation,
    useTransactionHistoryUpdateMutation
} from "../../../../../../Stores/Api/service";
import {useFormik} from "formik";
import * as Yup from "yup";
import Grid from "@mui/material/Grid2";
import {Alert, Button, FormControl, InputLabel, MenuItem, Select, Snackbar, TextField, Typography} from "@mui/material";
import {TransactionType} from "../../../../../../constants/TransactionType";
import {formatCurrency, formatTime} from "../../../../../../constants/Format";
import {TransactionStatus} from "../../../../../../constants/TransactionStatus";
import {createApi} from "@reduxjs/toolkit/query/react";

export default function TransactionHistoryEdit() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let {id} = useParams();
    id = id === 'null' ? null : id;

    const userSelectedId = useSelector((state) => state.storeReducer.userSelected.id);


    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;


    // API
    const [getQueryApi, getQueryApiResult] = useTransactionHistoryGetQueryMutation();
    const [update, updateResult] = useTransactionHistoryUpdateMutation();
    const [create, createResult] = useTransactionHistoryCreateMutation();

    const formik = useFormik({
        initialValues: {
            transactionType: '',
            amount: 1000,
            status: '',
            transactionTime: new Date().toISOString(),
            userId: userSelectedId,
        },
        validationSchema: Yup.object({
            transactionType: Yup.number().required(),
            amount: Yup.number()
                .typeError('Số tiền phải là một số hợp lệ')
                .min(1000, 'Số tiền phải lớn hơn 1.000 đ')
                .required(),
            status: Yup.number().required(),
        }),
        onSubmit: (values) => {
            console.log('Form Values:', values);
            if(id == null){
                fetchCreate(values);
            }
            else {
                fetchUpdate(values);
            }
        },
    });

    useEffect(() => {
        async function fetchUser() {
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

        fetchUser();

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
                transactionTime: new Date().toISOString(),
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

    const handleAmountChange = (event) => {
        const inputValue = event.target.value.replace(/[^0-9]/g, '');
        if (inputValue == '') {
            formik.setFieldValue('amount', null);
        } else {
            // Lọc ký tự không phải số
            const numericValue = inputValue ? parseInt(inputValue, 10) : 0; // Chuyển đổi thành số
            formik.setFieldValue('amount', Number(numericValue)); // Cập nhật giá trị vào formik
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
                <Grid container size={"grow"} justifyContent={"space-between"} paddingRight={"10px"}>
                    {/* Trường TransactionType */}
                    <FormControl
                        variant="filled"
                        sx={{ width: '23%' }}
                        error={formik.touched.transactionType && Boolean(formik.errors.transactionType)}
                    >
                        <InputLabel>Loại giao dịch</InputLabel>
                        <Select
                            id="transactionType"
                            name="transactionType"
                            value={formik.values.transactionType}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(TransactionType).map((type) => (
                                <MenuItem key={type.value} value={type.value}>
                                    {type.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={'all'} value={''}>
                                {'Xóa lựa chọn'}
                            </MenuItem>
                        </Select>
                        {formik.touched.transactionType && formik.errors.transactionType && (
                            <Typography color="error" variant="caption">
                                {formik.errors.transactionType}
                            </Typography>
                        )}
                    </FormControl>

                    {/* Trường Amount */}
                    <TextField
                        id="amount"
                        name="amount"
                        label="Số tiền"
                        variant="filled"
                        sx={{ width: '23%' }}
                        value={
                            formik.values.amount != null && formik.values.amount != ''
                                ? formatCurrency(formik.values.amount)
                                : formik.values.amount
                        }
                        onChange={handleAmountChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.amount && Boolean(formik.errors.amount)}
                        helperText={formik.touched.amount && formik.errors.amount}
                    />

                    {/* Trường Status */}
                    <FormControl
                        variant="filled"
                        sx={{ width: '23%' }}
                        error={formik.touched.status && Boolean(formik.errors.status)}
                    >
                        <InputLabel>Trạng thái</InputLabel>
                        <Select
                            id="status"
                            name="status"
                            value={formik.values.status}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            {Object.values(TransactionStatus).map((status) => (
                                <MenuItem key={status.value} value={status.value}>
                                    {status.label}
                                </MenuItem>
                            ))}
                            <MenuItem key={'all'} value={''}>
                                {'Xóa lựa chọn'}
                            </MenuItem>
                        </Select>
                        {formik.touched.status && formik.errors.status && (
                            <Typography color="error" variant="caption">
                                {formik.errors.status}
                            </Typography>
                        )}
                    </FormControl>

                    {/* Trường TransactionTime */}
                    <TextField
                        id="transactionTime"
                        name="transactionTime"
                        label="Thời gian giao dịch"
                        variant="filled"
                        sx={{ width: '23%' }}
                        value={formatTime(new Date().toISOString())} // Format thời gian
                        InputProps={{
                            readOnly: true, // Không cho chỉnh sửa
                        }}
                        helperText="Thời gian tự động được tạo"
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