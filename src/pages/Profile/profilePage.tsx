import { Button, Flex } from "antd";
import HeaderContent from "../../components/common/header";
import { useUser } from "../../hooks/useUser.hook";

import ProfileInfo from "./components/profileInfo";
import ProfileSetting from "./components/profileSetting";
import ProfileHeader from "./components/profileHeader";
import { useState } from "react";
import type { UpdateUserProfile } from "../../types/user.type";
import { useAuth } from "../../hooks/useAuth.hook";

const ProfilePage = () => {
  const { userProfile } = useUser();
  const { logoutMutation } = useAuth();
  const [isSetting, setIsSetting] = useState(false);
  const profile = userProfile.data;

  const buildDraft = (): UpdateUserProfile => ({
    name: profile?.name,
    email: profile?.email,
    phone: profile?.phone,
    birthDay:
      profile?.dateOfBirth && profile?.monthOfBirth && profile?.yearOfBirth
        ? `${profile.yearOfBirth}-${profile.monthOfBirth}-${profile.dateOfBirth}`
        : undefined,
  });
  const [dataUpdate, setDataUpdate] = useState<UpdateUserProfile>(buildDraft);


  const handleSetting = (value: boolean) => {
    setDataUpdate(buildDraft());
    setIsSetting(value);
  };

  return (
    <Flex vertical>
      <HeaderContent
        content={"Hồ sơ cá nhân"}
        secondaryContent={
          "Quản lý thông tin tài khoản và tùy chọn cá nhân của bạn"
        }
      />
      <Flex vertical gap={32} justify="space-between" className="mt-8!">
        <ProfileHeader
          data={userProfile.data ?? {}}
          setSetting={handleSetting}
          isSetting={isSetting}
          dataUpdate={dataUpdate}
        />
        <ProfileInfo
          data={userProfile.data}
          isSetting={isSetting}
          dataUpdate={dataUpdate}
          setDataUpdate={setDataUpdate}
        />
        <ProfileSetting />
        <Flex justify="end" align="center">
          <Button
            type="primary"
            danger
            size="large"
            className="max-[1440px]:w-full!"
            onClick={() => logoutMutation.mutate()}
          >
            Đăng xuất
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default ProfilePage;
