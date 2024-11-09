import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import ForgotPassword from "../../Pages/ForgotPassword/ForgotPassword";


const baseQuery = fetchBaseQuery({ baseUrl: "" });

// const localhost = "192.168.1.9";
// const localhost = "192.168.78.1";
const baseUrl = `http://localhost:5117`;
const baseQueryWithReauth = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);
    // console.log("custom", result);

    if (result.error && result.error.status === 401) {
        // try to get a new token
    }
    // console.log("args", args);

    return result;
};

export const smartParkingApi = createApi({
    baseQuery: baseQueryWithReauth,
    // tagTypes: ['Post'],
    endpoints: (build) => ({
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
        transactionHistoryCreate: build.mutation({
            query: ({ transactionHistory }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/create`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: transactionHistory
                };
            },
        }),
        transactionHistoryUpdate: build.mutation({
            query: ({ transactionHistory }) => {
                return {
                    url: `${baseUrl}/api/transaction-history/update`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: transactionHistory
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
    }),
});

export const {
    // Authentication
    useLoginMutation,
    useRegisterMutation,
    useForgotPasswordMutation,

    // User
    useGetUserMutation,
    useUpdateUserMutation,
    useAddUserMutation,
    useChangePasswordMutation,
    usePayMutation,
    usePaymentCallBackMutation,

    // TransactionHistory
    useTransactionHistoryCreateMutation,
    useTransactionHistoryUpdateMutation,
    useTransactionHistoryDeleteMutation,
    useTransactionHistoryGetQueryMutation,


} = smartParkingApi;
