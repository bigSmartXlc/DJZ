import type { User } from "#shared/types";
import { useAuthUser } from "./useAuthUser";

export const useAuth = () => {
  const authUser = useAuthUser();

  const setUser = (user: User | null) => {
    authUser.value = user;
  };

  const resetPassword = async (userName: string, password: string, newPassword: string) => {
    const data = await $fetch("/auth/resetPassword", {
      method: "POST",
      body: {
        userName,
        password,
        newPassword,
      },
    });

    return data;
  };

  const login = async (userName: string, password: string, rememberMe: boolean) => {
    const data = await $fetch("/auth/login", {
      method: "POST",
      body: {
        userName,
        password,
        rememberMe,
      },
    });

    setUser(data.user);

    return authUser;
  };

  const logout = async () => {
    const data = await $fetch("/auth/logout", {
      method: "POST",
    });

    setUser(data.user);
  };

  const me = async () => {
    if (!authUser.value) {
      try {
        const data = await $fetch("/auth/me", {
          headers: useRequestHeaders(["cookie"]) as HeadersInit,
        });

        setUser(data.user);
      } catch {
        setUser(null);
      }
    }

    return authUser;
  };

  return {
    login,
    logout,
    me,
    resetPassword
  };
};
