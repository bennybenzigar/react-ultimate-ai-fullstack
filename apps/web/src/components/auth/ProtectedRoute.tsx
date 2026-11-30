import { useAppSelector } from "../../hooks/reduxHooks"
import LoadingSpinner from "../ui/LoadingSpinner"

import {Navigate, Outlet} from "react-router-dom"
interface ProtectedRouteProps{

    allowedRoles?:Array<"ADMIN"| "MANAGER" | "USER">
}

function ProtectedRoute(
    {     allowedRoles
    }:ProtectedRouteProps
){

    const user= useAppSelector((state)=> state.auth.user)

    const initialized =useAppSelector((state)=> state.auth.initialized)


    if(!initialized){
        return(<LoadingSpinner message="checking your session ..."/>)
    }

    if (!user){
        return <Navigate  to="/login" replace/>

    }

    if(allowedRoles && !allowedRoles.includes(user.role)){
        return <Navigate  to="/unauthorized" replace/>
    }

    return <Outlet/>
}

export default ProtectedRoute