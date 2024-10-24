import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";


const baseQuery = fetchBaseQuery({ baseUrl: "" });

// const localhost = "192.168.1.9";
const localhost = "172.20.10.5";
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
    // baseQuery: axiosBaseQuery({
    //     baseUrl: '',
    // }),
    baseQuery: baseQueryWithReauth,
    // tagTypes: ['Post'],
    endpoints: (build) => ({
        login: build.mutation({
            query: ({ phoneNumber, password }) => {
                console.log("phoneNumber", phoneNumber)
                console.log("password", password)
                return {
                    url: `http://${localhost}:8099/adm/api/auth/login`,
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: {
                        phoneNumber: phoneNumber,
                        password: password,
                    },
                };
            },
        }),
        register: build.mutation({
            query: ({ fullName, phoneNumber, password, email }) => {
                return {
                    url: `http://${localhost}:8099/adm/api/user`,
                    method: "POST",
                    headers: {
                        accept: "application/json",
                        "Content-Type": "application/json",
                    },
                    body: {
                        fullName,
                        phoneNumber,
                        password,
                        email,
                    },
                };
            },
        }),
        updateUser: build.mutation({
            query: ({ user }) => {
                // console.log("UserUpdate", user);
                return {
                    url: `http://${localhost}:8099/adm/api/user`,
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
} = smartParkingApi;
