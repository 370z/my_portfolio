import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
    updateProfile,
    upsertProject,
    deleteProject,
    upsertExperience,
    deleteExperience,
    profileSchema,
    projectSchema,
    experienceSchema,
    uploadImage,
    deleteImage
} from "../api/serverHandlers";
import { login, logout, loginSchema } from "../api/authHandlers";
import { z } from "zod";

import { useNavigate } from "@tanstack/react-router";

type LoginInput = z.infer<typeof loginSchema>;
type ProfileInput = z.infer<typeof profileSchema>;
type ProjectInput = z.infer<typeof projectSchema>;
type ExperienceInput = z.infer<typeof experienceSchema>;

export const useLoginMutation = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (data: LoginInput) => login({ data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["auth-user"] });
            navigate({ to: "/admin" });
        },
    });
};

export const useLogoutMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: () => logout(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["auth-user"] });
        },
    });
};

export const useUpdateProfileMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: ProfileInput) => updateProfile({ data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["profile"] });
        },
    });
};

export const useUpsertProjectMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: ProjectInput) => upsertProject({ data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] });
        },
    });
};

export const useDeleteProjectMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteProject({ data: id }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["projects"] });
        },
    });
};

export const useUpsertExperienceMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: ExperienceInput) => upsertExperience({ data }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["experience"] });
        },
    });
};

export const useDeleteExperienceMutation = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteExperience({ data: id }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["experience"] });
        },
    });
};

export const useUploadImageMutation = () => {
    return useMutation({
        mutationFn: (formData: FormData) => uploadImage({ data: formData }),
    });
};

export const useDeleteImageMutation = () => {
    return useMutation({
        mutationFn: (url: string) => deleteImage({ data: url }),
    });
};
