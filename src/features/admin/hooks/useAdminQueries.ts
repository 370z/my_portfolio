import { QueryClient, useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../api/authHandlers";

export const authUserQueryOptions = {
    queryKey: ["auth-user"],
    queryFn: () => getAuthUser(),
    retry: false,
};

export const useAuthUserQuery = () => {
    return useQuery(authUserQueryOptions);
};

export const prefetchAuthUser = async (queryClient: QueryClient) => {
    await queryClient.prefetchQuery(authUserQueryOptions);
};
