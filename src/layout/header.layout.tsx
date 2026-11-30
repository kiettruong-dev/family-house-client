import {
  Avatar,
  Button,
  Dropdown,
  Flex,
  Select,
  Typography,
  type MenuProps,
} from "antd";
import { Header } from "antd/es/layout/layout";
import { headerStyle, wrapperStyle } from "./styles.layout";
import {
  MdOutlineEmail,
  MdOutlineKeyboardDoubleArrowLeft,
  MdOutlineKeyboardDoubleArrowRight,
} from "react-icons/md";
import { useAuth } from "../hooks/useAuth.hook";
import { SettingOutlined } from "@ant-design/icons";
import { LuHouse, LuLogOut } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";

interface HeaderProp {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}

const HeaderLayout = (prop: HeaderProp) => {
  const { user, logoutMutation } = useAuth();
  const items: MenuProps["items"] = [
    {
      key: "1",
      label: (
        <Flex align="center" gap={10}>
          <Avatar
            shape="square"
            size="large"
            src={user?.avatarUrl || undefined}
            className="bg-green-900!"
          >
            {user?.name?.charAt(0)}
          </Avatar>
          <Flex vertical>
            <Typography.Text>{user?.name}</Typography.Text>
            <Typography.Text type="secondary">{user?.email}</Typography.Text>
          </Flex>
        </Flex>
      ),
    },
    {
      type: "divider",
    },
    {
      key: "userId",
      label: (
        <Flex gap={10} align="center">
            <FaRegUser color="#000" />
          <Typography.Text>Mã người dụng:</Typography.Text>
          <Typography.Text>{user?.userId}</Typography.Text>
        </Flex>
      ),
      disabled: true
    },
    {
      key: "email",
      label: (
        <Flex gap={10} align="center">
          <MdOutlineEmail color="#000" />
          <Typography.Text>Email:</Typography.Text>
          <Typography.Text>{user?.email}</Typography.Text>
        </Flex>
      ),
      disabled: true,
    },
    {
      key: "2",
      label: "Cài đặt",
      icon: <SettingOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: "3",
      label: "Đăng xuất",
      icon: <LuLogOut />,
      danger: true,
      onClick: () => logoutMutation.mutate(),
    },
  ];
  return (
    <div className="sticky top-0 z-10" style={wrapperStyle}>
      <Header style={headerStyle}>
        <Flex justify="space-between" align="center" className="h-full w-full">
          <Flex align="center" gap={10}>
            <Button
              type="text"
              onClick={prop.onToggleCollapsed}
              icon={
                !prop.collapsed ? (
                  <MdOutlineKeyboardDoubleArrowLeft />
                ) : (
                  <MdOutlineKeyboardDoubleArrowRight />
                )
              }
            />
            <Select
              prefix={<LuHouse />}
              defaultValue="Gia đình 1"
              className="w-64"
              size="large"
            />
          </Flex>
          <Dropdown menu={{ items }}>
            <Avatar
              shape="square"
              size="large"
              src={user?.avatarUrl || undefined}
              className="bg-green-900! cursor-pointer"
            >
              {user?.name?.charAt(0)}
            </Avatar>
          </Dropdown>
        </Flex>
      </Header>
    </div>
  );
};

export default HeaderLayout;
