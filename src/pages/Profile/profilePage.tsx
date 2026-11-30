import { Flex, Typography } from "antd";
import HeaderContent from "../../components/common/header";
import { useUser } from "../../hooks/useUser.hook";
import AvatarUser from "../../components/common/avatarUser";

const ProfilePage = () => {
  const { userProfile } = useUser();
  return (
    <Flex vertical>
      <HeaderContent
        content={"Hồ sơ cá nhân"}
        secondaryContent={
          "Quản lý thông tin tài khoản và tùy chọn cá nhân của bạn"
        }
      />
      <Flex vertical>
        <Flex gap={10}>
          {userProfile && (
            <AvatarUser
              size={100}
              avatarUrl={userProfile.data?.avatarUrl}
              initialLetter={userProfile.data?.name.charAt(0)}
            />
          )}
          <Flex vertical gap={8}>
            <Typography.Title level={4}>
              {userProfile.data?.name}
            </Typography.Title>
            <Typography.Text>{userProfile.data?.email}</Typography.Text>
            <Typography.Text>{userProfile.data?.createdAt}</Typography.Text>
          </Flex>
        </Flex>
      </Flex>
      {JSON.stringify(userProfile.data)}
    </Flex>
  );
};

export default ProfilePage;
