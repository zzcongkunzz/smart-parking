import Grid from "@mui/material/Grid2";
import {useFormik} from "formik";
import * as Yup from 'yup';
import {Alert, Button, MenuItem, Snackbar, TextField} from "@mui/material";
import {useDispatch, useSelector} from "react-redux";
import {
    useAddUserMutation,
    useCheckEmailExistMutation, useCheckUsernameExistMutation,
    useGetUserMutation,
    useUpdateUserMutation
} from "../../../../Stores/Api/service";
import React, {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {ROLE_ADMIN} from "../../../../constants/roles";
import {formatCurrency} from "../../../../constants/Format";

export default function UserEdit() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    let {id} = useParams();
    id = id === 'null' ? null : id;

    const ROLE = useSelector((state) => state.storeReducer.ROLES);

    const admin = ROLE_ADMIN == ROLE;

    const [notification, setNotification] = React.useState({
        openNotification: false,
        messageNotification: '',
        severityNotification: "success",
    });
    const {openNotification, messageNotification, severityNotification} = notification;


    // API
    const [getUser, getUserResult] = useGetUserMutation();
    const [updateUser, updateUserResult] = useUpdateUserMutation();
    const [addUser, addUserResult] = useAddUserMutation();
    const [checkEmailExist, checkEmailExistResult] = useCheckEmailExistMutation();
    const [checkUsernameExist, checkUsernameExistResult] = useCheckUsernameExistMutation();

    const [userEmail, setUserEmail] = useState('');
    const [userUsername, setUserUsername] = useState('');

    const genderOptions = [
        {value: 0, label: 'Nam'},
        {value: 1, label: 'Nữ'},
    ];

    const roleOptions = [
        {value: 'admin', label: 'Admin'},
        {value: 'staff', label: 'Staff'},
        {value: 'customer', label: 'Customer'},
    ];

    const formik = useFormik({
        initialValues: {
            id: '',
            fullName: '',
            email: '',
            userName: '',
            password: '',
            balance: 0,
            cccd: '',
            address: '',
            gender: 0,
            role: '',
            phoneNumber: '',
        },
        validationSchema: Yup.object({
            fullName: Yup.string()
                .matches(/^\S+\s+\S+/, 'Họ và tên phải có ít nhất 2 từ')
                .required('Vui lòng nhập họ và tên'),
            email: Yup.string()
                .email('Email không hợp lệ')
                .required('Vui lòng nhập email'),
            userName: Yup.string()
                .matches(/^[a-zA-Z0-9](?:[a-zA-Z0-9._]{1,18}[a-zA-Z0-9])?$/, 'Tên đăng nhập chỉ có thể bao gồm chữ cái, số, dấu chấm hoặc dấu gạch dưới và không có ký tự đặc biệt ở đầu hoặc cuối')
                .min(3, 'Tên đăng nhập phải có ít nhất 3 ký tự')
                // .max(20, 'Tên đăng nhập không được quá 20 ký tự')
                .required('Vui lòng nhập tên đăng nhập'),
            password: id != null ? Yup.string().nullable() :
                Yup.string()
                    .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
                    .matches(/[A-Z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết hoa')
                    .matches(/[a-z]/, 'Mật khẩu phải có ít nhất 1 chữ cái viết thường')
                    .matches(/\d/, 'Mật khẩu phải có ít nhất 1 chữ số')
                    .matches(/[@$!%*?&.]/, 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt (bao gồm @, $, !, %, *, ?, &, .)')
                    .required('Vui lòng nhập mật khẩu'),
            balance: Yup.number()
                .min(0, 'Số dư không được âm')
                .required('Vui lòng nhập số dư'),
            cccd: Yup.string()
                .length(12, 'CCCD phải có 12 ký tự')
                .matches(/^[0-9]+$/, 'CCCD chỉ được chứa số')
                .nullable() // Cho phép giá trị null hoặc undefined
                .notRequired(),
            address: Yup.string()
                .notRequired(),
            gender: Yup.number()
                .oneOf([0, 1], 'Vui lòng chọn giới tính')
                .required('Vui lòng chọn giới tính'),
            role: Yup.string()
                .required('Vui lòng chọn vai trò'),
            phoneNumber: Yup.string()
                .matches(/^0\d{9}$/, 'Số điện thoại phải có 10 chữ số và bắt đầu bằng 0')
                .nullable()
                .notRequired(),
        }),

        onSubmit: (values) => {
            console.log('Thông tin người dùng:', values);
            // Xử lý logic cập nhật thông tin người dùng tại đây
            handleUpdateOrCreateUser(values);
        },
    });

    useEffect(() => {
        async function fetchUser() {
            if (id != null && id !== undefined) {
                await getUser({
                    id: id,
                }).unwrap()
                    .then((originalPromiseResult) => {
                        console.log(originalPromiseResult);

                        const newValues = {
                            id: originalPromiseResult.id !== null ? originalPromiseResult.id : formik.initialValues.id,
                            fullName: originalPromiseResult.fullName !== null ? originalPromiseResult.fullName : formik.initialValues.fullName,
                            email: originalPromiseResult.email !== null ? originalPromiseResult.email : formik.initialValues.email,
                            userName: originalPromiseResult.userName !== null ? originalPromiseResult.userName : formik.initialValues.userName,
                            password: originalPromiseResult.password !== null ? originalPromiseResult.password : formik.initialValues.password,
                            balance: originalPromiseResult.balance !== null ? originalPromiseResult.balance : formik.initialValues.balance,
                            cccd: originalPromiseResult.cccd !== null ? originalPromiseResult.cccd : formik.initialValues.cccd,
                            address: originalPromiseResult.address !== null ? originalPromiseResult.address : formik.initialValues.address,
                            gender: originalPromiseResult.gender !== null ? originalPromiseResult.gender : formik.initialValues.gender,
                            role: originalPromiseResult.role !== null ? originalPromiseResult.role : formik.initialValues.role,
                            phoneNumber: originalPromiseResult.phoneNumber !== null ? originalPromiseResult.phoneNumber : formik.initialValues.phoneNumber,
                        };

                        setUserEmail(newValues.email);
                        setUserUsername(newValues.userName);

                        // Gán lại giá trị cho formik
                        formik.setValues(newValues);

                    })
                    .catch((ex) => {

                    })
            }
        }

        fetchUser();

    }, [id]);

    const handleUpdateOrCreateUser = async (values) => {
        if (id != null && id !== undefined) {
            await updateUser({
                user: values
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log(originalPromiseResult);

                    setNotification({
                        openNotification: true,
                        messageNotification: 'Cập nhật thông tin thành công',
                        severityNotification: "success"
                    });

                    // dispatch(storeSlice.actions.login(originalPromiseResult));
                    // navigate('/login')

                })
                .catch((ex) => {
                    console.log("Exception: ,", ex)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Tên đăng nhập hoặc email đã tồn tại.',
                        severityNotification: "error"
                    });
                })
        }
        else if (admin) {
            await addUser({
                user: {
                    ...values,
                    id: null,
                }
            }).unwrap()
                .then((originalPromiseResult) => {
                    console.log(originalPromiseResult);

                    setNotification({
                        openNotification: true,
                        messageNotification: 'Thêm người dùng mới thành công',
                        severityNotification: "success"
                    });

                    // dispatch(storeSlice.actions.login(originalPromiseResult));
                    // navigate('/login')

                })
                .catch((ex) => {
                    console.log("Exception: ,", ex)
                    setNotification({
                        openNotification: true,
                        messageNotification: 'Tên đăng nhập hoặc email đã tồn tại.',
                        severityNotification: "error"
                    });
                })
        }
    }

    async function handleCheckEmailExistBlur(e) {
        formik.handleBlur(e);

        if (!formik.errors.email
            && formik.values.email != null
            && formik.values.email !== ''
            && formik.values.email !== userEmail
        ) {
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

        if (!formik.errors.userName
            && formik.values.userName != null
            && formik.values.userName !== ''
            && formik.values.userName !== userUsername
        ) {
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

    // Hàm xử lý khi người dùng nhập
    const handleBalanceChange = (event) => {
        const inputValue = event.target.value.replace(/[^0-9]/g, ''); // Lọc ký tự không phải số
        const numericValue = inputValue ? parseInt(inputValue, 10) : 0; // Chuyển đổi thành số
        formik.setFieldValue('balance', numericValue); // Cập nhật giá trị vào formik
    };

    return (<>
        <form onSubmit={formik.handleSubmit} style={{}}>

                <Grid display={"flex"} flexWrap={"wrap"} justifyContent={"space-between"}
                    sx={{padding: '10px 20px'}}
                >
                    <TextField
                        label="Họ và tên"
                        name="fullName"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.fullName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                        helperText={formik.touched.fullName && formik.errors.fullName}
                    />

                    <TextField
                        label="Email"
                        name="email"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={handleCheckEmailExistBlur}
                        error={formik.touched.email && Boolean(formik.errors.email)}
                        helperText={formik.touched.email && formik.errors.email}
                    />

                    {admin && <TextField
                        label="Tên đăng nhập"
                        name="userName"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.userName}
                        onChange={formik.handleChange}
                        onBlur={handleCheckUsernameExistBlur}
                        error={formik.touched.userName && Boolean(formik.errors.userName)}
                        helperText={formik.touched.userName && formik.errors.userName}
                    />}

                    {admin && id == null && <TextField
                        label="Mật khẩu"
                        name="password"
                        type="password"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.password && Boolean(formik.errors.password)}
                        helperText={formik.touched.password && formik.errors.password}
                    />}

                    <TextField
                        label="Số dư"
                        name="balance"
                        type="text" // Đặt type là text để cho phép định dạng
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formatCurrency(formik.values.balance)} // Hiển thị giá trị đã định dạng
                        onChange={handleBalanceChange} // Sử dụng hàm xử lý riêng
                        onBlur={formik.handleBlur}
                        error={formik.touched.balance && Boolean(formik.errors.balance)}
                        helperText={formik.touched.balance && formik.errors.balance}
                        disabled={!admin}
                    />

                    <TextField
                        label="CCCD"
                        name="cccd"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.cccd}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.cccd && Boolean(formik.errors.cccd)}
                        helperText={formik.touched.cccd && formik.errors.cccd}
                    />

                    <TextField
                        label="Địa chỉ"
                        name="address"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.address}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.address && Boolean(formik.errors.address)}
                        helperText={formik.touched.address && formik.errors.address}
                    />

                    <TextField
                        select
                        label="Giới tính"
                        name="gender"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.gender}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.gender && Boolean(formik.errors.gender)}
                        helperText={formik.touched.gender && formik.errors.gender}
                    >
                        {genderOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    {admin && <TextField
                        select
                        label="Vai trò"
                        name="role"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.role}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.role && Boolean(formik.errors.role)}
                        helperText={formik.touched.role && formik.errors.role}
                    >
                        {roleOptions.map((option) => (
                            <MenuItem key={option.value} value={option.value}>
                                {option.label}
                            </MenuItem>
                        ))}
                    </TextField>}

                    <TextField
                        label="Số điện thoại"
                        name="phoneNumber"
                        variant="filled"
                        sx={{ width: '47%' }}
                        margin="normal"
                        value={formik.values.phoneNumber}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.phoneNumber && Boolean(formik.errors.phoneNumber)}
                        helperText={formik.touched.phoneNumber && formik.errors.phoneNumber}
                    />
                </Grid>
                <Grid display={"flex"} flexWrap={"wrap"} justifyContent={"space-between"}>
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ marginTop: 2}}
                        onClick={() => {navigate(-1);}}
                    >
                        Hủy bỏ
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ marginTop: 2}}
                    >
                        Lưu dữ liệu
                    </Button>
                </Grid>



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

    </>)
}