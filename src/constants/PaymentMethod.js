export const PaymentMethod = Object.freeze({
    ACCOUNT_MONEY: {
        value: 0,
        label: "Tiền tài khoản"
    },
    MONTHLY_TICKET: {
        value: 1,
        label: "Vé tháng"
    },
    OTHER_PAYMENT: {
        value: 2,
        label: "Các loại thanh toán khác"
    },
    PROCESSING_OTHER_PAYMENT: {
        value: 3,
        label: "Đang xử lý thanh toán"
    }
});