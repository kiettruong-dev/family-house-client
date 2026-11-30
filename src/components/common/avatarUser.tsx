import { Avatar, type AvatarProps } from "antd";

type AvatarUserProp = {
  avatarUrl: string | undefined;
  initialLetter: string | undefined;
  // Preset của antd hoặc số px bất kỳ (VD: 120), hoặc object responsive
  size?: AvatarProps["size"];
  // CSS tuỳ chỉnh thêm từ bên ngoài
  className?: string;
  style?: React.CSSProperties;
};
const AvatarUser = ({
  avatarUrl,
  initialLetter,
  size = "large",
  className,
  style,
}: AvatarUserProp) => {
  return (
    <Avatar
      shape="square"
      size={size}
      src={avatarUrl || undefined}
      className={`bg-green-900! ${className ?? ""}`}
      style={style}
    >
      {initialLetter}
    </Avatar>
  );
};

export default AvatarUser;
