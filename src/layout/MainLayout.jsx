import { Outlet } from "react-router-dom";
import Navber from "../component/share/Navber/Navber";


const MainLayout = () => {
    return (
        <div>
            <Navber></Navber>
            <Outlet/>
        </div>
    );
};

export default MainLayout;