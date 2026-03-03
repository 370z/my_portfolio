import { useQuery } from "@tanstack/react-query";
import { getProfile, getProjects, getExperience } from "../api/serverHandlers";

export const useProfileQuery = () => {
    return useQuery({
        queryKey: ["profile"],
        queryFn: () => getProfile(),
    });
};

export const useProjectsQuery = () => {
    return useQuery({
        queryKey: ["projects"],
        queryFn: () => getProjects(),
    });
};

export const useExperienceQuery = () => {
    return useQuery({
        queryKey: ["experience"],
        queryFn: () => getExperience(),
    });
};
