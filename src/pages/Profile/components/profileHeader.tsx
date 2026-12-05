import { Button, Flex, message, Typography } from "antd";
import AvatarUser from "../../../components/common/avatarUser";
import { FaRegCalendarAlt } from "react-icons/fa";
import { formatDate } from "../../../utils/helper.util";
import { EditOutlined } from "@ant-design/icons";
import { TbCancel } from "react-icons/tb";
import type { UpdateUserProfile } from "../../../types/user.type";
import { useUser } from "../../../hooks/useUser.hook";

type ProfileHeaderProps = {
  data: {
    name?: string | undefined;
    email?: string | undefined;
    avatarUrl?: string | undefined;
    createdAt?: string | undefined;
  };
  setSetting: (value: boolean) => void;
  isSetting: boolean;
  dataUpdate: UpdateUserProfile;
};

const ProfileHeader = ({ data, setSetting, isSetting, dataUpdate }: ProfileHeaderProps) => {
  const {updateUserProfileMutation, userProfile} = useUser()
  const isLoading = updateUserProfileMutation.isPending
  const handleSaveChanges = () => {
    if (!userProfile.data?._id) {
      console.error("User ID is not available");
      message.error("Không thể cập nhật hồ sơ, vui lòng thử lại sau.");
      return;
    }
    updateUserProfileMutation.mutate(
      { updatedProfile: dataUpdate, _id: userProfile.data._id },
      {
        onSuccess: () => setSetting(false),
      },
    );
  }
  return (
    <Flex justify="space-between" align="start">
      <Flex gap={10}>
        {data && (
          <AvatarUser
            size={100}
            avatarUrl={data?.avatarUrl}
            initialLetter={data?.name?.charAt(0)}
          />
        )}
        <Flex vertical gap={8}>
          <Typography.Title level={4}>{data?.name}</Typography.Title>
          <Typography.Text>{data?.email}</Typography.Text>
          <Flex gap={10} align="center">
            <FaRegCalendarAlt />
            <Typography.Text>Ngày tham gia:</Typography.Text>
            <Typography.Text>{formatDate(data?.createdAt)}</Typography.Text>
          </Flex>
        </Flex>
      </Flex>
      {isSetting ? (
        <Flex gap={10}>
          <Button
            variant="outlined"
            danger
            disabled={isLoading}
            icon={<TbCancel />}
            onClick={() => setSetting(false)}
          >
            Hủy chỉnh sửa
          </Button>
          <Button
            type="primary"
            icon={<EditOutlined />}
            loading={isLoading}
            onClick={handleSaveChanges}
          >
            Lưu thay đổi
          </Button>
        </Flex>
      ) : (
        <Button
          type="primary"
          icon={<EditOutlined />}
          onClick={() => setSetting(true)}
        >
          Chỉnh sửa thông tin
        </Button>
      )}
    </Flex>
  );
};

export default ProfileHeader;
