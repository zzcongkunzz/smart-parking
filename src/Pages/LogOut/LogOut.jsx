import {useDispatch} from "react-redux";
import {useNavigate} from "react-router-dom";
import {storeSlice} from "../../Stores/Reducer";

export default function LogOut() {
    const dispatch = useDispatch();
    const navigate= useNavigate();

    dispatch(storeSlice.actions.logout());
    navigate('/')
    return (<></>)
}