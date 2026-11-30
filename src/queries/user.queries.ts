import { queryOptions } from "@tanstack/react-query";
import { userApi } from "../apis/user.api";

export const userKeys = {
  all: ["user"] as const,
  profile: () => [...userKeys.all, "profile"] as const,
};
export const userQueries = {
  profile: () => {
    return queryOptions({
      queryKey: userKeys.profile(),
      queryFn: () => userApi.getProfile(),
      retry: false,
    });
  },
};
