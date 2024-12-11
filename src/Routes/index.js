import Login from "../Pages/Login/Login";
import LoginAndRegisterLayout from "../Layout/LoginAndRegisterLayout/LoginAndRegisterLayout";
import UserManagement from "../Pages/Admin/UserManagement/UserManagement";
import LoginAdminLayout from "../Layout/LoginAdminLayout/LoginAdminLayout";
import LoginLayout from "../Layout/LoginLayout/LoginLayout";
import Staff from "../Pages/Staff/Staff";
import CustomerHome from "../Pages/Customer/CustomerHome/CustomerHome";
import LogOut from "../Pages/LogOut/LogOut";
import Register from "../Pages/Register/Register";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";
import UserEdit from "../Pages/Admin/UserManagement/UserEdit/UserEdit";
import ChangePassword from "../Pages/ChangePassword/ChangePassword";
import TopUpAccount from "../Pages/Customer/TopUpAccount/TopUpAccount";
import TransactionHistory from "../Pages/Customer/TransactionHistory/TransactionHistory";
import VehicleEdit from "../Pages/Admin/UserManagement/UserManagementDetail/VehicleAndMonthlyTicketManagement/VehicleEdit/VehicleEdit";
import StaffParkingFee from "../Pages/Staff/StaffParkingFee/StaffParkingFee";
import UserManagementDetail from "../Pages/Admin/UserManagement/UserManagementDetail/UserManagementDetail.js";
import VehicleAndMonthlyTicketsManagement
    from "../Pages/Admin/UserManagement/UserManagementDetail/VehicleAndMonthlyTicketManagement/VehicleAndMonthlyTicketManagement";
import TransactionHistoryManagement
    from "../Pages/Admin/UserManagement/UserManagementDetail/TransactionHistoryManagement/TransactionHistoryManagement";
import TransactionHistoryEdit
    from "../Pages/Admin/UserManagement/UserManagementDetail/TransactionHistoryManagement/TransactionHistoryEdit/TransactionHistoryEdit";
import ReportManagement from "../Pages/Admin/ReportManagement/ReportManagement";
import VehicleType from "../Pages/Admin/VehicleType/VehicleType";
import VehicleTypeEdit from "../Pages/Admin/VehicleType/VehicleTypeEdit/VehicleTypeEdit";
import ParkingLot from "../Pages/Admin/ParkingLot/ParkingLot";
import ParkingTicket from "../Pages/Admin/ParkingTicket/ParkingTicket";
import ParkingHistory from "../Pages/Admin/ParkingHistory/ParkingHistory";
import ParkingLotEdit from "../Pages/Admin/ParkingLot/ParkingLotEdit/ParkingLotEdit";
import PrintParkingTicket from "../Pages/Staff/PrintParkingTicket/PrintParkingTicket";

const authenticationRouter = [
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
]

const publicRouter = [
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
        path: '/userManagementDetail',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý tài khoản'}
            >
                <UserManagementDetail></UserManagementDetail>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/userManagementDetail/vehicleAndMonthlyTicketManagement',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý xe và vé tháng của người dùng'}
            >
                <VehicleAndMonthlyTicketsManagement></VehicleAndMonthlyTicketsManagement>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/Vehicle/:id',
        element: (() => (
            <LoginAdminLayout
                title="Chỉnh sửa thông tin xe"
            >
                <VehicleEdit></VehicleEdit>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/userManagementDetail/transactionHistoryManagement',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý lịch sử giao dịch của người dùng'}
            >
                <TransactionHistoryManagement></TransactionHistoryManagement>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/transactionHistory/:id',
        element: (() => (
            <LoginAdminLayout
                title={'Chỉnh sửa lịch sử giao dịch'}
            >
                <TransactionHistoryEdit></TransactionHistoryEdit>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/reportManagement',
        element: (() => (
            <LoginAdminLayout
                title={'Báo cáo thống kê'}
            >
                <ReportManagement></ReportManagement>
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
    {
        path: '/VehicleType',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý loại xe'}
            >
                <VehicleType></VehicleType>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/VehicleType/:id',
        element: (() => (
            <LoginAdminLayout
                title={'Thêm mới hoặc sửa loại xe'}
            >
                <VehicleTypeEdit></VehicleTypeEdit>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/ParkingLot',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý chỗ đỗ xe'}
            >
                <ParkingLot></ParkingLot>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/ParkingLot/:id',
        element: (() => (
            <LoginAdminLayout
                title={'Thêm mới hoặc sửa chỗ đỗ xe'}
            >
                <ParkingLotEdit></ParkingLotEdit>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/ParkingTicket',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý vé xe'}
            >
                <ParkingTicket></ParkingTicket>
            </LoginAdminLayout>
        ))()
    },
    {
        path: '/ParkingHistory',
        element: (() => (
            <LoginAdminLayout
                title={'Quản lý lịch sử gửi xe'}
            >
                <ParkingHistory></ParkingHistory>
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
    {
        path: '/user/topUpAccount',
        element: (() => (
            <LoginLayout
                title={'Thanh toán phí gửi xe'}
            >
                <StaffParkingFee></StaffParkingFee>
            </LoginLayout>
        ))()
    },
    {
        path: '/printParkingTicket/:id',
        element: (() => (
            <LoginLayout
                title={'Thông tin vé gửi xe'}
            >
                <PrintParkingTicket></PrintParkingTicket>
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
    {
        path: '/Vehicle/:id',
        element: (() => (
            <LoginLayout
                title="Thông tin xe"
            >
                <VehicleEdit></VehicleEdit>
            </LoginLayout>
        ))()
    },
];

export {authenticationRouter, publicRouter, adminRouter, staffRouter, customerRouter}
