import { Tag, type TagProps } from "antd";
import { STATUS_USER } from "../../constants/status.constant";

const RenderStatusUser = ({ status }: { status: string | undefined }) => {
  const MAP_STATUS: Record<string, { text: string; style: TagProps['styles'] }> = {
    [STATUS_USER.ACTIVE]: {
      text: "Hoạt động",
      style: { root: { backgroundColor: "transparent", color: "#4ADE80", borderColor: "#4ADE80" } },
    },
    [STATUS_USER.INACTIVE]: {
      text: "Không hoạt động",
      style: { root: { backgroundColor: "transparent", color: "#F87171", borderColor: "#F87171" } },
    },
  };
  const statusInfo = MAP_STATUS[status || ""];
  return (
    <Tag
        styles={statusInfo?.style}
        
    >
      {statusInfo?.text || "Không xác định"}
    </Tag>
  );
};

export default RenderStatusUser;
