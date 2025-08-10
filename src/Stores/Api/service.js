import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ForgotPassword from "../../Pages/ForgotPassword/ForgotPassword";
import {AES, enc} from "crypto-js";
import {DecryptStore} from "../../constants/EncryptEndDecrypt";
import {storeSlice} from "../Reducer";


const baseQuery = fetchBaseQuery({ baseUrl: "" });

// const localhost = "192.168.1.9";
// const localhost = "192.168.78.1";
const baseUrl = `http://localhost:5117`;
const baseQueryWithReauth = async (args, api, extraOptions) => {
    //Lấy ra dữ liệu
    const store = DecryptStore();

    //Thêm ACCESS_TOKEN vào header
    args.headers = args?.headers ?? {};
    args.headers.Authorization = `Bearer ${store?.ACCESS_TOKEN}`;
    let result = await baseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 401) {

        const argRTK = {
            url: `${baseUrl}/api/authentication/RefreshJwtToken`,
            method: "POST",
            headers: {
                accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(store?.REFRESH_TOKEN),
        };

        const refreshResult = await baseQuery(argRTK, api, extraOptions);

        if (refreshResult.data) {
            // Thêm token mới vào store
            // console.log(refreshResult.data);
            api.dispatch(storeSlice.actions.login(refreshResult.data));

            // Đổi lại token mới cho header
            args.headers.Authorization = `Bearer ${refreshResult.data.token}`
            result = await baseQuery(args, api, extraOptions);
            // console.log(args);
        } else {
            api.dispatch(storeSlice.actions.logout());
        }


    }
    // console.log("args", args);

    return result;
};

export const smartParkingApi = createApi({
    baseQuery: baseQueryWithReauth,
    // tagTypes: ['Post'],
    endpoints: (build) => ({
        // Authentication
        login: build.mutation({
            query: ({ userName, password }) => {
                console.log("phoneNumber", userName)
                console.log("password", password)
                return {
                    url: `${baseUrl}/api/authentication/login`,
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: {
                        userName: userName,
                        password: password,
                    },
                };
            },
        }),
        register: build.mutation({
            query: ({ fullName, userName, email, password }) => {
                return {
                    url: `${baseUrl}/api/authentication/register`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        fullName,
                        userName,
                        email,
                        password,
                    },
                };
            },
        }),
        forgotPassword: build.mutation({
            query: ({  email }) => {
                return {
                    url: `${baseUrl}/api/authentication/forgotPassword`,
                    method: "POST",
                    headers: {
                        accept: "*/*",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(email),
                };
            },
        }),
        CheckEmailExist: build.mutation({
            query: ({  email }) => {
                return {
                    url: `${baseUrl}/api/authentication/CheckEmailExist`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(email),
                };
            },
        }),
        CheckUsernameExist: build.mutation({
            query: ({  username }) => {
                return {
                    url: `${baseUrl}/api/authentication/CheckUsernameExist`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(username),
                };
            },
        }),

        // User
        getUser: build.mutation({
            query: ({ id}) => {
                return {
                    url: `${baseUrl}/api/user/getUser/${id}`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        userGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/user/getQuery`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        addUser: build.mutation({
            query: ({ user }) => {
                // console.log("UserUpdate", user);
                return {
                    url: `${baseUrl}/api/user/addUser`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: user,
                };
            },
        }),
        updateUser: build.mutation({
            query: ({ user }) => {
                // console.log("UserUpdate", user);
                return {
                    url: `${baseUrl}/api/user/updateUser`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: user,
                };
            },
        }),
        userDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/user/deleteUser/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        changePassword: build.mutation({
            query: ({ userId, currentPassword, newPassword}) => {
                // console.log("UserUpdate", user);
                return {
                    url: `${baseUrl}/api/user/changePassword`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        userId: userId,
                        currentPassword: currentPassword,
                        newPassword: newPassword,
                    },
                };
            },
        }),
        pay: build.mutation({
            query: ({ userId, amount}) => {
                // console.log("UserUpdate", user);
                return {
                    url: `${baseUrl}/api/user/pay`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        userId: userId,
                        amount: amount,
                    },
                };
            },
        }),
        paymentCallBack: build.mutation({
            query: ({ queryString}) => {
                return {
                    url: `${baseUrl}/api/user/paymentCallBack${queryString}`,
                    method: "GET",
                };
            },
        }),
        // TransactionHistory
        transactionHistoryCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        transactionHistoryUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        transactionHistoryDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        transactionHistoryGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        // Vehicle
        vehicleCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/vehicle/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        vehicleUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/vehicle/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        vehicleDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/vehicle/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        vehicleGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/vehicle/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        vehicleGetByLicensePlate: build.mutation({
            query: ({ licensePlate }) => {
                return {
                    url: `${baseUrl}/api/vehicle/get-vehicle-by-license-plate?licensePlate=${licensePlate}`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        // VehicleType
        VehicleTypeCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/vehicle-type/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        VehicleTypeUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/vehicle-type/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        VehicleTypeDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/vehicle-type/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        VehicleTypeGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/vehicle-type/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        // ParkingLot
        ParkingLotCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-lot/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        ParkingLotUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-lot/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        ParkingLotDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/parking-lot/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        ParkingLotGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/parking-lot/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        GetNumberOfParkingLotByVehicleType: build.mutation({
            query: () => {
                return {
                    url: `${baseUrl}/api/parking-lot/get-number-of-parking-lot-by-vehicle-type`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        // MonthlyTicket
        monthlyTicketCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        monthlyTicketUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        monthlyTicketDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        monthlyTicketGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),
        getMonthlyTicketOfVehicle:  build.mutation({
            query: ({ vehicleId }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/get-monthly-ticket-of-vehicle/${vehicleId}`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        monthlyTicketExtension: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/monthly-ticket/extension-monthlyticket`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(id),
                };
            },
        }),
        // ParkingTicket
        parkingTicketCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-ticket/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        parkingTicketUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-ticket/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        parkingTicketDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/parking-ticket/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        parkingTicketDeleteByLicensePlate: build.mutation({
            query: ({ licensePlate }) => {
                return {
                    url: `${baseUrl}/api/parking-ticket/delete-by-license-plate/${licensePlate}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        parkingTicketGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/parking-ticket/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),

        // ParkingHistory
        parkingHistoryCreate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-history/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        parkingHistoryUpdate: build.mutation({
            query: ({ data }) => {
                return {
                    url: `${baseUrl}/api/parking-history/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: data
                };
            },
        }),
        parkingHistoryDelete: build.mutation({
            query: ({ id }) => {
                return {
                    url: `${baseUrl}/api/parking-history/delete/${id}`,
                    method: "DELETE",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        parkingHistoryGetQuery: build.mutation({
            query: ({ parameters }) => {
                return {
                    url: `${baseUrl}/api/parking-history/get-query`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: parameters
                };
            },
        }),

        // VehicleEntryAndExit
        licensePlateDetector: build.mutation({
            query: ({ image }) => {
                const formData = new FormData();
                formData.append('image', image); // 'image' là tên field mà API yêu cầu

                return {
                    url: `${baseUrl}/api/vehicle-entry-and-exit/license-plate-detector`,
                    method: 'POST',
                    headers: {
                        accept: '*/*', // Sử dụng */* vì có thể API không yêu cầu application/json
                    },
                    body: formData,
                };
            },
        }),
        vehicleEntry: build.mutation({
            query: ({ licensePlate, vehicleTypeId }) => {
                return {
                    url: `${baseUrl}/api/vehicle-entry-and-exit/vehicle-entry`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        licensePlate,
                        vehicleTypeId
                    }
                };
            },
        }),
        vehicleExit: build.mutation({
            query: ({ licensePlate}) => {
                return {
                    url: `${baseUrl}/api/vehicle-entry-and-exit/vehicle-exit`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        licensePlate,
                    }
                };
            },
        }),
        calculateParkingFee: build.mutation({
            query: ({ parkingTicketId }) => {
                return {
                    url: `${baseUrl}/api/vehicle-entry-and-exit/calculate-parking-fee/${parkingTicketId}`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
        //Report
        report: build.mutation({
            query: ({ month, year }) => {
                const query = month != null && month !== '' ?
                    `?month=${month}&year=${year}` :
                    `?year=${year}`;

                return {
                    url: `${baseUrl}/api/report/get-report-data${query}`,
                    method: "GET",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                };
            },
        }),
    }),
});

export const {
    // Authentication
    useLoginMutation,
    useRegisterMutation,
    useForgotPasswordMutation,
    useCheckUsernameExistMutation,
    useCheckEmailExistMutation,

    // User
    useGetUserMutation,
    useUserGetQueryMutation,
    useUpdateUserMutation,
    useAddUserMutation,
    useUserDeleteMutation,
    useChangePasswordMutation,
    usePayMutation,
    usePaymentCallBackMutation,

    // TransactionHistory
    useTransactionHistoryCreateMutation,
    useTransactionHistoryUpdateMutation,
    useTransactionHistoryDeleteMutation,
    useTransactionHistoryGetQueryMutation,

    // Vehicle
    useVehicleCreateMutation,
    useVehicleUpdateMutation,
    useVehicleDeleteMutation,
    useVehicleGetQueryMutation,
    useVehicleGetByLicensePlateMutation,

    // VehicleType
    useVehicleTypeCreateMutation,
    useVehicleTypeUpdateMutation,
    useVehicleTypeDeleteMutation,
    useVehicleTypeGetQueryMutation,

    // ParkingLot
    useParkingLotCreateMutation,
    useParkingLotUpdateMutation,
    useParkingLotDeleteMutation,
    useParkingLotGetQueryMutation,
    useGetNumberOfParkingLotByVehicleTypeMutation,

    // MonthlyTicket
    useMonthlyTicketCreateMutation,
    useMonthlyTicketUpdateMutation,
    useMonthlyTicketDeleteMutation,
    useMonthlyTicketGetQueryMutation,
    useGetMonthlyTicketOfVehicleMutation,
    useMonthlyTicketExtensionMutation,

    // ParkingTicket
    useParkingTicketCreateMutation,
    useParkingTicketUpdateMutation,
    useParkingTicketDeleteMutation,
    useParkingTicketDeleteByLicensePlateMutation,
    useParkingTicketGetQueryMutation,

    // ParkingHistory
    useParkingHistoryCreateMutation,
    useParkingHistoryUpdateMutation,
    useParkingHistoryDeleteMutation,
    useParkingHistoryGetQueryMutation,

    // VehicleEntryAndExit
    useLicensePlateDetectorMutation,
    useVehicleEntryMutation,
    useVehicleExitMutation,
    useCalculateParkingFeeMutation,

    //Report
    useReportMutation,


} = smartParkingApi;
