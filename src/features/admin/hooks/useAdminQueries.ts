import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../api/authHandlers";

export const useAuthUserQuery = () => {
    return useQuery({
        queryKey: ["auth-user"],
        queryFn: () => getAuthUser(),
        retry: false,
    });
};
