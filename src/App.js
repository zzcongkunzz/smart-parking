import './App.css';
import {Navigate, Route, Routes} from "react-router-dom";
import {adminRouter, authenticationRouter, customerRouter, publicRouter, staffRouter} from "./Routes";
import {useDispatch, useSelector} from "react-redux";
import {ROLE_ADMIN, ROLE_CUSTOMER, ROLE_STAFF, ROLE_USER} from "./constants/roles";
import {storeSlice} from "./Stores/Reducer";

function App() {
    const renderRoutes = (routes) => {
        return routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element}/>
        ));
    };
    const dispatch = useDispatch();

    const ACCESS_TOKEN = useSelector((state) => state.storeReducer.ACCESS_TOKEN);
    const RefreshTokenExpiresAt = useSelector((state) => state.storeReducer.RefreshTokenExpiresAt);

    const ROLE = useSelector((state) => state.storeReducer.ROLES);
    const admin = ROLE_ADMIN == ROLE;
    const staff = ROLE_STAFF == ROLE;
    const customer = ROLE_CUSTOMER == ROLE;

    if(ACCESS_TOKEN == null  ||
        (ACCESS_TOKEN != null &&  new Date(RefreshTokenExpiresAt).getTime() < Date.now())
    ){
        dispatch(storeSlice.actions.logout());
        return (
            <Routes>
                {renderRoutes(authenticationRouter)}

                {/* Điều hướng người dùng đến /login nếu không có token */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        );
    }
    else {
        return (<>
            <Routes>
                {/* Public Routes */}
                {renderRoutes(publicRouter)}

                {/* Admin Routes */}
                {admin && renderRoutes(adminRouter)}

                {/* Staff Routes */}
                {staff && renderRoutes(staffRouter)}

                {/* Customer Routes */}
                {customer && renderRoutes(customerRouter)}

                <Route path="*" element={<Navigate to={`${ROLE}/home`} replace />} />

            </Routes>
        </>);
    }
}

export default App;
