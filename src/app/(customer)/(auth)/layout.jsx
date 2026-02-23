import {RequireGuest} from "@/lib/auth/specific/customer";

const MainAuthLayout = ({children}) => {
    return (
        <RequireGuest redirectTo="/dashboard">
            {children}
        </RequireGuest>
    )
}

export default MainAuthLayout;