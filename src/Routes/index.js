import Login from "../Pages/Login/Login";
import LoginAndRegisterLayout from "../Layout/LoginAndRegisterLayout/LoginAndRegisterLayout";
import UserManagement from "../Pages/UserManagement/UserManagement";
import LoginAdminLayout from "../Layout/LoginAdminLayout/LoginAdminLayout";
import LoginLayout from "../Layout/LoginLayout/LoginLayout";
import Staff from "../Pages/Staff/Staff";
import CustomerHome from "../Pages/Customer/CustomerHome/CustomerHome";
import LogOut from "../Pages/LogOut/LogOut";
import Register from "../Pages/Register/Register";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";
import UserEdit from "../Pages/UserManagement/UserEdit/UserEdit";
import ChangePassword from "../Pages/ChangePassword/ChangePassword";
import TopUpAccount from "../Pages/Customer/TopUpAccount/TopUpAccount";
import TransactionHistory from "../Pages/Customer/TransactionHistory/TransactionHistory";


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
    {
        path: '/user/:id',
        element: (() => (
            <LoginAdminLayout
                title={'Thông tin tài khoản'}
            >
                <UserEdit></UserEdit>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/user/changePassword',
        element: (() => (
            <LoginAdminLayout
                title={'Thay đổi mật khẩu'}
            >
                <ChangePassword></ChangePassword>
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
    {
        path: '/user/:id',
        element: (() => (
            <LoginLayout
                title="Thông tin tài khoản"
            >
                <UserEdit></UserEdit>
            </LoginLayout>
        ))()
    },
    {
        path: '/user/changePassword',
        element: (() => (
            <LoginLayout
                title={'Thay đổi mật khẩu'}
            >
                <ChangePassword></ChangePassword>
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
    {
        path: '/user/:id',
        element: (() => (
            <LoginLayout
                title="Thông tin tài khoản"
            >
                <UserEdit></UserEdit>
            </LoginLayout>
        ))()
    },
    {
        path: '/user/changePassword',
        element: (() => (
            <LoginLayout
                title={'Thay đổi mật khẩu'}
            >
                <ChangePassword></ChangePassword>
            </LoginLayout>
        ))()
    },
    {
        path: '/user/topUpAccount',
        element: (() => (
            <LoginLayout
                title={'Nạp tiền vào tài khoản'}
            >
                <TopUpAccount></TopUpAccount>
            </LoginLayout>
        ))()
    },
    {
        path: '/user/transactionHistory',
        element: (() => (
            <LoginLayout
                title={'Lịch sử giao dịch'}
            >
                <TransactionHistory></TransactionHistory>
            </LoginLayout>
        ))()
    },
];

export {publicRouter, adminRouter, staffRouter, customerRouter}
