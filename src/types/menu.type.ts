import type { MenuProps } from "antd";
import type { RolesType } from "../constants";

export type MenuItem = Required<MenuProps>["items"][number];
export type SubMenuItem = Omit<
    Required<MenuProps>["items"][number],
    "children"
> & {
    url?: string;
    activeKey: string[];
    label: string;
    icon?: React.ReactNode;
    role: RolesType[];
};

export type MenuItemType = MenuItem & {
    url?: string;
    label: string;
    key: string;
    activeKey: string[];
    children?: SubMenuItem[];
    $ishidden?: boolean;
    icon?: React.ReactNode;
    role: RolesType[];
};