import { Collapse, Flex, Typography, type CollapseProps } from "antd"
import { GoShieldCheck } from "react-icons/go";
import { PiChartPieSliceDuotone } from "react-icons/pi";

const ProfileSetting = () => {
    const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;
  const items: CollapseProps["items"] = [
    {
      key: "1",
      label: (
        <Flex align="center" gap={14}>
          <GoShieldCheck size={35} />
          <Flex vertical>
            <Typography.Title level={5}>Bảo mật tài khoản</Typography.Title>
            <Typography.Text type="secondary">
              Đổi mật khẩu, quản lý thiết bị
            </Typography.Text>
          </Flex>
        </Flex>
      ),
      children: <p>{text}</p>,
    },
    {
      key: "2",
      label: (
        <Flex align="center" gap={14}>
          <PiChartPieSliceDuotone size={35} />
          <Flex vertical>
            <Typography.Title level={5}>Tùy chọn cá nhân</Typography.Title>
            <Typography.Text type="secondary">
              Màu sắc, giao diện
            </Typography.Text>
          </Flex>
        </Flex>
      ),
      children: <p>{text}</p>,
    },
  ];
  return (
    <Flex vertical gap={8}>
          <Typography.Title level={4}>CÀI ĐẶT</Typography.Title>
          <Collapse expandIconPlacement="end" bordered={false} items={items} />
        </Flex>
  )
}

export default ProfileSetting