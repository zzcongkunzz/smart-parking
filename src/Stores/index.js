import StoreReducer from "./Reducer";
import {configureStore} from "@reduxjs/toolkit";
import {setupListeners} from "@reduxjs/toolkit/query";
import {smartParkingApi} from "./Api/service";


export const store = configureStore({
    reducer: {
        storeReducer: StoreReducer,
        [smartParkingApi.reducerPath]: smartParkingApi.reducer
    },
    // Thêm api middleware để enable các tính năng như caching, invalidation, polling của rtk-query
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(smartParkingApi.middleware)
})

// Optional, nhưng bắt buộc nếu dùng tính năng refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch)
