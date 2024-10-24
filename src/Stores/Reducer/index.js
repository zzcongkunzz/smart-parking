import {
    createSlice,
} from "@reduxjs/toolkit";
import {initReducer, initStoreReducer} from "./initStoreReducer";
import {json} from "react-router-dom";

let store = {};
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
