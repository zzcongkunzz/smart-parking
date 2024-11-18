import {TransactionType} from "./TransactionType";
import {TransactionStatus} from "./TransactionStatus";
import {ParkingTicketType} from "./ParkingTicketType";
import {PaymentMethod} from "./PaymentMethod";

export const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND'}).format(value);
};

export const getTransactionType = (transactionTypeValue) => {
    const transactionType = Object.values(TransactionType).find(
        (type) => type.value === transactionTypeValue
    );
    return transactionType ? transactionType.label : "Không xác định";
};

export const getTransactionStatus = (transactionStatusValue) => {
    const transactionStatus = Object.values(TransactionStatus).find(
        (status) => status.value === transactionStatusValue
    );
    return transactionStatus ? transactionStatus.label : "Không xác định";
};

export const getParkingTicketType = (parkingTicketTypeValue) => {
    const parkingTicketType = Object.values(ParkingTicketType).find(
        (type) => type.value === parkingTicketTypeValue
    );
    return parkingTicketType ? parkingTicketType.label : "Không xác định";
};

export const getPaymentMethodType = (paymentMethodTypeValue) => {
    const paymentMethodType = Object.values(PaymentMethod).find(
        (type) => type.value === paymentMethodTypeValue
    );
    return paymentMethodType ? paymentMethodType.label : "Không xác định";
};

export const formatTime = (transactionTime) => {
    if (!transactionTime.endsWith('Z') && !transactionTime.endsWith('z')) {
        transactionTime = transactionTime + 'z';
    }

    if (transactionTime.endsWith('Z')) {
        transactionTime = transactionTime.slice(0, -1) + 'z';
    }

    // console.log("transactionTime", transactionTime);

    const date = new Date(transactionTime);

    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();

    return `${hours}:${minutes} ${day}/${month}/${year}`;
};