import {createAuthProvider} from "@/lib/auth/shared/createAuthProvider";
import useBusinessAuthStore   from './store'

const BusinessAuthProvider = createAuthProvider(useBusinessAuthStore)

export default BusinessAuthProvider