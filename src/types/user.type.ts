export interface UserProfileType {
    _id: string;
    email: string;
    __v: number;
    avatarUrl: string;
    createdAt: string;
    name: string;
    phone: string;
    status: string;
    updatedAt: string;
    userId: string;
    dateOfBirth: string;
    monthOfBirth: string;
    yearOfBirth: string;
};
export interface UpdateUserProfile {
    name?: string;
    email?: string;
    phone?: string;
    birthDay?: string;
}