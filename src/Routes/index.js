import Login from "../Pages/Login/Login";
import LoginAndRegisterLayout from "../Layout/LoginAndRegisterLayout/LoginAndRegisterLayout";
import UserManagement from "../Pages/UserManagement/UserManagement";
import LoginAdminLayout from "../Layout/LoginAdminLayout/LoginAdminLayout";
import LoginLayout from "../Layout/LoginLayout/LoginLayout";
import Staff from "../Pages/Staff/Staff";
import CustomerHome from "../Pages/CustomerHome/CustomerHome";
import LogOut from "../Pages/LogOut/LogOut";
import Register from "../Pages/Register/Register";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";


const publicRouter = [
    {
        path: '/login',
        element: (() => (
            <LoginAndRegisterLayout
                title="Đăng Nhập"
            >
                <Login></Login>
            </LoginAndRegisterLayout>
        ))()
    },
    {
        path: '/register',
        element: (() => (
            <LoginAndRegisterLayout
                title="Đăng Kí Tài Khoản"
            >
                <Register></Register>
            </LoginAndRegisterLayout>
        ))()
    },
    {
        path: '/forgotPassword',
        element: (() => (
            <LoginAndRegisterLayout
                title="Quên mật khẩu"
            >
                <ForgotPassword></ForgotPassword>
            </LoginAndRegisterLayout>
        ))()
    },
    {
        path: '/logOut',
        element: (() => (
            <LogOut></LogOut>
        ))()
    },
];

const adminRouter = [
    {
        path: '/admin/home',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý tài khoản'}
            >
                <UserManagement></UserManagement>
            </LoginAdminLayout>
        ))()
    },
];

const staffRouter = [
    {
        path: '/staff/home',
        element: (() => (
            <LoginLayout
                title="Quản lý xe vào ra"
            >
                <Staff></Staff>
            </LoginLayout>
        ))()
    },
];

const customerRouter = [
    {
        path: '/customer/home',
        element: (() => (
            <LoginLayout
                title="Trang Chủ"
            >
                <CustomerHome></CustomerHome>
            </LoginLayout>
        ))()
    },
];

export {publicRouter, adminRouter, staffRouter, customerRouter}
