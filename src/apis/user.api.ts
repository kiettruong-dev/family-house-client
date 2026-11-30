import { API_URL } from "../constants"
import type { UserProfileType } from "../types/user.type"
import api from "./axios.config"

export const userApi = {
    getProfile: async () => {
        const response = await api.get<UserProfileType>(API_URL.PROFILE)
        return response.data
    }
}