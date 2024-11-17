import {
    createSlice,
} from "@reduxjs/toolkit";
import {initReducer, } from "./initStoreReducer";
import {json} from "react-router-dom";

let store;
const itm = localStorage.getItem("store");
if (!!itm) {
    // Nếu dùng mã hóa
    // const bytes = AES.decrypt(itm, secret);
    // const decrypted = bytes.toString(enc.Utf8);
    // store = JSON.parse(decrypted);

    // Không dùng mã hóa
    store = JSON.parse(itm);

    //console.log(store);
}

export const storeSlice = createSlice({
    name: 'store',
    initialState: (store ?? initReducer),
    reducers: {
        login: {
            reducer: (state, action) => {
                // console.log("state", state);
                state.ACCESS_TOKEN = action.payload.token;
                state.EXPIRES_AT = action.payload.expiresAt;
                state.REFRESH_TOKEN = action.payload.refreshToken;
                state.ROLES = action.payload.roles[0];
                state.user = action.payload.userInformation;
                // console.log(current(state));
            }
        },
        logout: {
            reducer: (state, action) => {
                // console.log("state", state);
                Object.assign(state, initReducer);
                // console.log(current(state));
            }
        },
        paymentSuccess: {
            reducer: (state, action) => {
                // console.log("state", state);
                state.user.balance = action.payload;
                // console.log(current(state));
            }
        },
        licensePlateParkingHistory: {
            reducer: (state, action) => {
                // console.log("state", state);
                state.licensePlateParkingHistory = action.payload;
                // console.log(current(state));
            }
        },
        userSelected: {
            reducer: (state, action) => {
                // console.log("state", state);
                state.userSelected = action.payload;
                // console.log(current(state));
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addMatcher((action) => action.type.includes('store'),
                (state, action) => {
                    let data = { ...state };
                    // Nếu dùng mã hóa
                    // sessionStorage.setItem("store", AES.encrypt(JSON.stringify(data), secret).toString());

                    // Không dùng mã hóa
                    localStorage.setItem('store', JSON.stringify(data));
                })
            .addDefaultCase((state, action) => {

            })
    }
})

const StoreReducer = storeSlice.reducer
export default StoreReducer
