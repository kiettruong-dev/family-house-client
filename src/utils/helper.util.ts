import dayjs from "dayjs";
import Cookies from "js-cookie";
import { FORMAT_DATE } from "../constants";
export const getCookieValue = (cookieKey: string): string | null => {
  const cookies = Cookies.get(cookieKey);
  return cookies || null;
};
export const formatDate = (date: string | Date | undefined | null) => {
  if (!date) {
    return "";
  }
  return dayjs(date).format(FORMAT_DATE);
}
export const renderOld=(yearOfBirth: string | undefined | null) => {
  if (!yearOfBirth) {
    return "";
  }
  const currentYear = new Date().getFullYear();
  const age = currentYear - parseInt(yearOfBirth, 10);
  return age;
}