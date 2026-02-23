"use client";
import {AuthProvider} from "@/lib/auth/specific/customer";

const MyAccountLayoutWrapper = ({children}) => {
    return (
        <AuthProvider>
            {children}
        </AuthProvider>
    )
}
export default MyAccountLayoutWrapper;