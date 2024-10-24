import './App.css';
import {Route, Routes} from "react-router-dom";
import {adminRouter, customerRouter, publicRouter, staffRouter} from "./Routes";

function App() {
    const renderRoutes = (routes) => {
        return routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element}/>
        ));
    };

    return (<>
        <Routes>
            {/* Public Routes */}
            {renderRoutes(publicRouter)}

            {/* Admin Routes */}
            {renderRoutes(adminRouter)}

            {/* Staff Routes */}
            {renderRoutes(staffRouter)}

            {/* Customer Routes */}
            {renderRoutes(customerRouter)}
        </Routes>
    </>);


}

export default App;
