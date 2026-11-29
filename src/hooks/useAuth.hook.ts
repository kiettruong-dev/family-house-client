import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authQueries } from "../queries/auth.queries";
import { authApi } from "../apis/auth.api";
import { useNavigate } from "react-router-dom";
import type { LoginCredentials } from "../types/auth.type";
import { message } from "antd";

export const useAuth = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: user, isLoading: isInitializing } = useQuery(
    authQueries.user(),
  );

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: () => {
      authQueries.user();
      navigate("/");
      message.success("Đăng nhập thành công");
    },
    onError: (error) => {
      console.error(error);
      message.error("Đăng nhập không thành công, vui lòng kiểm tra lại.");
    },
  });
  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: authQueries.user().queryKey });
      navigate("/login");
      message.success("Đăng xuất thành công");
    },
  });
  return {
    user,
    isInitializing,
    loginMutation,
    logoutMutation,
  };
};
