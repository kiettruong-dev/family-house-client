import { API_URL } from "../constants";
import type { UpdateUserProfile, UserProfileType } from "../types/user.type";
import api from "./axios.config";

export const userApi = {
  getProfile: async () => {
    const response = await api.get<UserProfileType>(API_URL.PROFILE);
    return response.data;
  },
  updateProfile: async (updatedProfile: UpdateUserProfile, _id: string): Promise<UserProfileType> => {
    const response = await api.patch(API_URL.UPDATE_PROFILE.replace('{id}', _id), updatedProfile);
    return response.data;
  }
};
