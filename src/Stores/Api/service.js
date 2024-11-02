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
                    url: `${baseUrl}/api/user/forgotPassword`,
                    method: "POST",
                    headers: {
                        accept: "*/*",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(email),
                };
            },
        }),
        updateUser: build.mutation({
            query: ({ user }) => {
                // console.log("UserUpdate", user);
                return {
                    url: `${baseUrl}/adm/api/user`,
                    method: "PUT",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        users: user,
                    },
                };
            },
        }),

    }),
});

export const {
    useLoginMutation,
    useRegisterMutation,
    useForgotPasswordMutation,
} = smartParkingApi;
