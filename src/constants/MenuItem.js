import {useSelector} from "react-redux";

const publicMenuItem = [
    {
        title: "Thông tin tài khoản",
        url: `/user/myUserId`,
    },
    {
        title: "Đổi mật khẩu",
        url: "/user/changePassword"
    },
    {
        title: "Đăng xuất",
        url: "/logOut"
    },
];

const adminMenuItem = [

];

const staffMenuItem = [

];

const customerMenuItem = [
    {
        title: "Nạp tiền vào tài khoản",
        url: "/user/topUpAccount"
    },
    {
        title: "Lịch sử giao dịch",
        url: "/user/transactionHistory"
    },
];

export {publicMenuItem, adminMenuItem, staffMenuItem, customerMenuItem}