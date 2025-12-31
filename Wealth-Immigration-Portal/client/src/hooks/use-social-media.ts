import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type SocialMediaInput } from "@shared/routes";

export function useSocialMedia() {
  return useQuery({
    queryKey: [api.socialMedia.list.path],
    queryFn: async () => {
      const res = await fetch(api.socialMedia.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch social media");
      return api.socialMedia.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSocialMedia() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: SocialMediaInput) => {
      const res = await fetch(api.socialMedia.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        if (res.status === 400) {
          const error = api.socialMedia.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to create social media link");
      }
      return api.socialMedia.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.socialMedia.list.path] }),
  });
}

export function useDeleteSocialMedia() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.socialMedia.delete.path, { id });
      const res = await fetch(url, { 
        method: "DELETE",
        credentials: "include" 
      });
      
      if (!res.ok) {
        if (res.status === 401) throw new Error("Unauthorized");
        if (res.status === 404) throw new Error("Social media link not found");
        throw new Error("Failed to delete social media link");
      }
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.socialMedia.list.path] }),
  });
}
