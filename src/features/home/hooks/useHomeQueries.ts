import { QueryClient, useQuery } from "@tanstack/react-query";
import { getProfile, getProjects, getExperience } from "../api/serverHandlers";

export const profileQueryOptions = {
    queryKey: ["profile"],
    queryFn: () => getProfile(),
};

export const projectsQueryOptions = {
    queryKey: ["projects"],
    queryFn: () => getProjects(),
};

export const experienceQueryOptions = {
    queryKey: ["experience"],
    queryFn: () => getExperience(),
};

export const useProfileQuery = () => {
    return useQuery(profileQueryOptions);
};

export const useProjectsQuery = () => {
    return useQuery(projectsQueryOptions);
};

export const useExperienceQuery = () => {
    return useQuery(experienceQueryOptions);
};

export const prefetchHomeData = async (queryClient: QueryClient) => {
    await Promise.all([
        queryClient.prefetchQuery(profileQueryOptions),
        queryClient.prefetchQuery(projectsQueryOptions),
        queryClient.prefetchQuery(experienceQueryOptions),
    ]);
};
