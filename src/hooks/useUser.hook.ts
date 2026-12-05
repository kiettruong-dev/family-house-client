import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userQueries } from "../queries/user.queries";
import { userApi } from "../apis/user.api";
import type { UpdateUserProfile } from "../types/user.type";
import { message } from "antd";
import { authQueries } from "../queries/auth.queries";

export const useUser = () => {
  const queryClient = useQueryClient();
  const userProfile = useQuery(userQueries.profile());
  const updateUserProfileMutation = useMutation({
    mutationFn: (data: { updatedProfile: UpdateUserProfile; _id: string }) =>
      userApi.updateProfile(data.updatedProfile, data._id),
    onSuccess: () => {
      message.success("Cập nhật hồ sơ thành công");
      queryClient.invalidateQueries(userQueries.profile());
      queryClient.invalidateQueries(authQueries.user());
    },
    onError: (error) => {
      console.error(error);
      message.error("Cập nhật hồ sơ không thành công, vui lòng thử lại.");
    },
  });
  return {
    userProfile,
    updateUserProfileMutation,
  };
};
