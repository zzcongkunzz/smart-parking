import {Alert, Box, Button, Snackbar, TextField, Typography} from "@mui/material";
import React, {useState} from "react";
import {storeSlice} from "../../Stores/Reducer";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
    useCheckEmailExistMutation,
    useCheckUsernameExistMutation,
    useLoginMutation,
    useRegisterMutation
} from "../../Stores/Api/service";
import {formatCurrency} from "../../constants/Format";

export default function Register() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    // API
    const [register, registerResult] = useRegisterMutation();
    const [checkEmailExist, checkEmailExistResult] = useCheckEmailExistMutation();
    const [checkUsernameExist, checkUsernameExistResult] = useCheckUsernameExistMutation();

    const formik = useFormik({
        initialValues: {
            fullName: '',
            email: '',
            userName: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: Yup.object({
            fullName: Yup.string()
                .matches(/^\S+\s+\S+/, 'Họ và tên phải có ít nhất 2 từ')
                .required('Vui lòng nhập họ và tên'),
            email: Yup.string()
                .email('Email không hợp lệ')
                .required('Vui lòng nhập email'),
            userName: Yup.string()
                .min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự')
                .matches(/^[a-zA-Z0-9](?:[a-zA-Z0-9._]{1,18}[a-zA-Z0-9])?$/, 'Tên đăng nhập chỉ có thể bao gồm chữ cái, số, dấu chấm hoặc dấu gạch dưới và không có ký tự đặc biệt ở đầu hoặc cuối')
                // .max(20, 'Tên đăng nhập không được quá 20 ký tự')
                .required('Vui lòng nhập tên đăng nhập'),
            password: Yup.string()
                .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
                .matches(/[A-Z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết hoa')
                .matches(/[a-z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết thường')
                .matches(/\d/, 'Mật khẩu phải có ít nhất 1 chữ số')
                .matches(/[@$!%*?&.]/, 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt (bao gồm @, $, !, %, *, ?, &, .)')
                .required('Vui lòng nhập mật khẩu'),
            confirmPassword: Yup.string()
                .oneOf([Yup.ref('password'), null], 'Mật khẩu không khớp')
                .required('Vui lòng nhập lại mật khẩu'),
        }),
        onSubmit: (values) => {
            // Thực hiện đăng nhập với các giá trị từ Formik
            console.log("dang ki", values);
            handleRegister(values);
        },
    });

    const handleRegister = async (values) => {
        // e.preventDefault();
        // Xử lý đăng nhập ở đây (ví dụ: gửi thông tin đến API)
        // console.log('Username:', userRegister);

        await register({
            fullName: values.fullName,
            email: values.email,
            userName: values.userName,
            password: values.password,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: 'Đăng kí thành công',
                    severityNotification: "success"
                });

                // dispatch(storeSlice.actions.login(originalPromiseResult));
                navigate('/login')

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Tên đăng nhập hoặc email đã tồn tại.',
                    severityNotification: "error"
                });
            })
    };

    async function handleCheckEmailExistBlur(e) {
        formik.handleBlur(e);

        if (!formik.errors.email && formik.values.email != null && formik.values.email !== '') {
            await checkEmailExist({
                email: formik.values.email
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log(originalPromiseResult);
                    if (Boolean(originalPromiseResult)){
                        formik.setFieldError("email", "Email này đã tồn tại");
                    }
                })
                .catch((ex) => {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Oh no lỗi hệ thống rồi.',
                        severityNotification: "error"
                    });
                })
        }


    }

    async function handleCheckUsernameExistBlur(e) {
        formik.handleBlur(e);

        if (!formik.errors.userName && formik.values.userName != null && formik.values.userName !== '') {
            await checkUsernameExist({
                username: formik.values.userName
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log(originalPromiseResult);
                    if (Boolean(originalPromiseResult)){
                        formik.setFieldError("userName", "UserName này đã tồn tại");
                    }
                })
                .catch((ex) => {
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Oh no lỗi hệ thống rồi.',
                        severityNotification: "error"
                    });
                })
        }


    }

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (<Box
        sx={{
            width: 400,
            padding: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: 3,
            borderRadius: 2,
            backgroundColor: 'white',
            minHeight: '70vh',
        }}
    >
        <Typography variant="h5" gutterBottom>
            Đăng Kí Tài Khoản
        </Typography>

        <form onSubmit={formik.handleSubmit} style={{width: '100%'}}>

            <TextField
                label="Họ và Tên"
                variant="outlined"
                fullWidth
                margin="normal"
                id="fullName"
                name="fullName"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                helperText={formik.touched.fullName && formik.errors.fullName}
                autoComplete="email"
            />

            <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            id="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={handleCheckEmailExistBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
            autoComplete="email"
        />

            <TextField
                label="Tên đăng nhập"
                variant="outlined"
                fullWidth
                margin="normal"
                id="userName"
                name="userName"
                value={formik.values.userName}
                onChange={formik.handleChange}
                onBlur={handleCheckUsernameExistBlur}
                error={formik.touched.userName && Boolean(formik.errors.userName)}
                helperText={formik.touched.userName && formik.errors.userName}
                autoComplete="username"
            />

            <TextField
                label="Mật khẩu"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                id="password"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
                autoComplete="new-password"
            />

            <TextField
                label="Xác nhận mật khẩu"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                id="confirmPassword"
                name="confirmPassword"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                autoComplete="new-password"
            />

            <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{marginTop: 2}}
            >
                Đăng kí
            </Button>
        </form>

        <Typography variant="body2" sx={{marginTop: 3, cursor: 'pointer'}} onClick={() => {
            navigate('/login')
        }}>
            Bạn đã có tài khoản? <strong>Đăng nhập.</strong>
        </Typography>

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
    </Box>)
}