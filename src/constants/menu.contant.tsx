import { GoHome } from "react-icons/go";
import type { MenuItemType } from "../types/menu.type";
import { ROLES } from "./role.constant";
import { FiUsers } from "react-icons/fi";
import { BsWallet2 } from "react-icons/bs";
import { MdOutlineSettings } from "react-icons/md";
import { APP_URL } from "./router.constant";

export const items: MenuItemType[] = [
  {
    key: "1",
    label: "Trang chủ",
    icon: <GoHome size={22} />,
    role: [ROLES.ADMIN, ROLES.MEMBER],
    activeKey: ["1"],
    url: APP_URL.HOME
  },
  {
    key: "2",
    label: "Gia đình",
    icon: <FiUsers />,
    role: [ROLES.ADMIN, ROLES.MEMBER],
    activeKey: ["2"],
    children: [
      {
        key: "2.1",
        label: "Danh sách gia đình",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["2.1"],
        url: APP_URL.LIST_HOME,
      },
      {
        key: "2.2",
        label: "Thành viên",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["2.2"],
        url: APP_URL.MEMBER,
      },
      {
        key: "2.3",
        label: "Gia phả",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["2.3"],
        url: APP_URL.TREE_FAMILY,
      },
    ],
  },
  {
    key: "3",
    label: "Tài chính",
    icon: <BsWallet2 />,
    role: [ROLES.ADMIN, ROLES.MEMBER],
    activeKey: ["3"],
    children: [
      {
        key: "3.1",
        label: "Tổng quan",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["3.1"],
        url: APP_URL.FINANCE,
      },
      {
        key: "3.2",
        label: "Lịch sử giao dịch",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["3.2"],
        url: APP_URL.TRANSACTION,
      },
      {
        key: "3.3",
        label: "Hóa đơn",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["3.3"],
        url: APP_URL.BILL,
      },
    ],
  },
  {
    key: "4",
    label: "Hệ thống",
    icon: <MdOutlineSettings />,
    role: [ROLES.ADMIN, ROLES.MEMBER],
    activeKey: ["4"],
    children: [
      {
        key: "4.1",
        label: "Hồ sơ cá nhân",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["4.1"],
        url: APP_URL.USER_PROFILE,
      },
      {
        key: "4.2",
        label: "Cài đặt",
        role: [ROLES.ADMIN, ROLES.MEMBER],
        activeKey: ["4.2"],
      },
    ],
  },
];
