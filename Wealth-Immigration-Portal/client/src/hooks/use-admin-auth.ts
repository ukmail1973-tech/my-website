import { useQuery, useMutation } from "@tanstack/react-query";

interface AdminUser {
  username: string;
}

async function fetchAdminUser(): Promise<AdminUser | null> {
  const response = await fetch("/api/admin/session", {
    credentials: "include",
  });

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`${response.status}: ${response.statusText}`);
  }

  return response.json();
}

async function logoutAdmin(): Promise<void> {
  await fetch("/api/admin/logout", {
    method: "POST",
    credentials: "include",
  });
}

export function useAdminAuth() {
  const { data: admin, isLoading } = useQuery<AdminUser | null>({
    queryKey: ["/api/admin/session"],
    queryFn: fetchAdminUser,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const logoutMutation = useMutation({
    mutationFn: logoutAdmin,
    onSuccess: () => {
      // Redirect to login
      window.location.href = "/admin-login";
    },
  });

  return {
    admin,
    isLoading,
    isAuthenticated: !!admin,
    logout: logoutMutation.mutate,
    isLoggingOut: logoutMutation.isPending,
  };
}
