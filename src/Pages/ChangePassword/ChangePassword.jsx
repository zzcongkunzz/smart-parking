import {useFormik} from "formik";
import * as Yup from 'yup';
import {Alert, Box, Button, Checkbox, FormControlLabel, Snackbar, TextField, Typography} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import React, {useState} from "react";
import {useChangePasswordMutation, useRegisterMutation} from "../../Stores/Api/service";

export default function ChangePassword() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;

    //Store
    const userInformation = useSelector((state) => state.storeReducer.user);

    // API
    const [changePassword, changePasswordResult] = useChangePasswordMutation();



    const formik = useFormik({
        initialValues: {
            currentPassword: '',
            newPassword: '',
            confirmNewPassword: '',
        },
        validationSchema: Yup.object({
            currentPassword: Yup.string()
                .required('Vui lòng nhập mật khẩu hiện tại'),
            newPassword: Yup.string()
                .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
                .matches(/[A-Z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết hoa')
                .matches(/[a-z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết thường')
                .matches(/\d/, 'Mật khẩu phải có ít nhất 1 chữ số')
                .matches(/[@$!%*?&.]/, 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt (bao gồm @, $, !, %, *, ?, &, .)')
                .required('Vui lòng nhập mật khẩu'),
            confirmNewPassword: Yup.string()
                .oneOf([Yup.ref('newPassword'), null], 'Mật khẩu không khớp')
                .required('Vui lòng nhập lại mật khẩu'),
        }),
        onSubmit: (values) => {
            console.log('Form data:', values);
            // Thực hiện các xử lý gửi form tại đây, ví dụ gửi API để đổi mật khẩu
            handleChangePassword(values);
        },
    });

    const handleChangePassword = async (values) => {
        await changePassword({
            userId: userInformation.id,
            currentPassword: values.currentPassword,
            newPassword: values.newPassword,
        }).unwrap()
            .then((originalPromiseResult) => {
                console.log(originalPromiseResult);

                setNotification({
                    openNotification: true,
                    messageNotification: 'Thay đổi mật khẩu thành công',
                    severityNotification: "success"
                });

                setTimeout(() => {
                    navigate('/logOut'); // Thay '/trang-muc-tieu' thành trang bạn muốn chuyển đến
                }, 1000);

            })
            .catch((ex) => {
                console.log("Exception: ,", ex)
                setNotification({
                    openNotification: true,
                    messageNotification: 'Mật khẩu cũ không chính xác.',
                    severityNotification: "error"
                });
            })
    };

    const handleCloseNotification = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setNotification({...notification, openNotification: false});
    }

    return (<>
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '2rem',
            }}
        >
            <form onSubmit={formik.handleSubmit} style={{ width: '100%', maxWidth: '500px' }}>
                <TextField
                    fullWidth
                    variant="outlined"
                    margin="normal"
                    label="Mật khẩu hiện tại"
                    name="currentPassword"
                    type="password"
                    value={formik.values.currentPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.currentPassword && Boolean(formik.errors.currentPassword)}
                    helperText={formik.touched.currentPassword && formik.errors.currentPassword}
                />
                <TextField
                    fullWidth
                    variant="outlined"
                    margin="normal"
                    label="Mật khẩu mới"
                    name="newPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={formik.values.newPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.newPassword && Boolean(formik.errors.newPassword)}
                    helperText={formik.touched.newPassword && formik.errors.newPassword}
                />
                <TextField
                    fullWidth
                    variant="outlined"
                    margin="normal"
                    label="Xác nhận mật khẩu mới"
                    name="confirmNewPassword"
                    type={showPassword ? 'text' : 'password'}
                    value={formik.values.confirmNewPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.confirmNewPassword && Boolean(formik.errors.confirmNewPassword)}
                    helperText={formik.touched.confirmNewPassword && formik.errors.confirmNewPassword}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={showPassword}
                            onChange={() => setShowPassword(!showPassword)}
                        />
                    }
                    label="Hiển thị mật khẩu"
                    sx={{ color: 'white' }} // Đổi màu chữ thành trắng
                />
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ marginTop: '1rem' }}
                    onClick={() => {navigate(-1);}}
                >
                    Hủy bỏ
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ marginTop: '1rem' }}
                >
                    Đổi mật khẩu
                </Button>
            </form>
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
        </Box>
    </>)
}