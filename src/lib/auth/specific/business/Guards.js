import {createAuthGuards} from "@/lib/auth/shared/createAuthGuards";
import useBusinessAuthStore   from './store'

const {
    RequireAuth:       RequireBusiness,
    RequireGuest:      RequireBusinessGuest,
    RequirePermission: RequireBusinessPermission,
} = createAuthGuards(useBusinessAuthStore)

export { RequireBusiness, RequireBusinessGuest, RequireBusinessPermission }