import { useQuery } from "@tanstack/react-query";
import { userQueries } from "../queries/user.queries";

export const useUser = () => {
  const userProfile = useQuery(userQueries.profile());
  return {
    userProfile,
  };
};
