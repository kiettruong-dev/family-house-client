import { Col, DatePicker, Divider, Flex, Input, Row, Typography } from "antd";
import { formatDate, renderOld } from "../../../utils/helper.util";
import RenderStatusUser from "../../../components/common/renderStatusUser";
import type { RangePickerProps } from "antd/es/date-picker";
import dayjs from "dayjs";
import type { UpdateUserProfile } from "../../../types/user.type";

type ProfileInfoProps = {
  data?: {
    name?: string;
    email?: string;
    phone?: string;
    dateOfBirth?: string;
    monthOfBirth?: string;
    yearOfBirth?: string;
    createdAt?: string;
    updatedAt?: string;
    status?: string;
  };
  isSetting?: boolean;
  dataUpdate: UpdateUserProfile;
  setDataUpdate: (data: UpdateUserProfile) => void;
};

const ProfileInfo = ({ data, isSetting, dataUpdate, setDataUpdate }: ProfileInfoProps) => {
  const styles = {
    input: {
      root: {
        backgroundColor: "transparent",
        borderColor: "#4ADE80",
      },
    },
    datePicker: {
      root: {
        backgroundColor: "transparent",
        borderColor: "#4ADE80",
      },
      suffix: {
        color: "#4ADE80",
      },
    },
  };
  const disabledDate: RangePickerProps["disabledDate"] = (current) => {
    return current && current > dayjs().endOf("day");
  };
 
  return (
    <Flex vertical gap={8}>
      <Typography.Title level={4}>THÔNG TIN CÁ NHÂN</Typography.Title>
      <Row>
        <Col span={12}>
          <Typography.Text>Họ và tên:</Typography.Text>
        </Col>
        <Col span={12}>
          {isSetting ? (
            <Input
              styles={styles.input}
              defaultValue={data?.name}
              onChange={(e) =>
                setDataUpdate({ ...dataUpdate, name: e.target.value })
              }
            />
          ) : (
            <Typography.Text>{data?.name}</Typography.Text>
          )}
        </Col>
        <Divider />
        <Col span={12}>
          <Typography.Text>Email:</Typography.Text>
        </Col>
        <Col span={12}>
          {isSetting ? (
            <Input
              styles={styles.input}
              defaultValue={data?.email}
              onChange={(e) =>
                setDataUpdate({ ...dataUpdate, email: e.target.value })
              }
            />
          ) : (
            <Typography.Text>{data?.email}</Typography.Text>
          )}
        </Col>
        <Divider />

        <Col span={12}>
          <Typography.Text>Số điện thoại:</Typography.Text>
        </Col>
        <Col span={12}>
          {isSetting ? (
            <Input
              styles={styles.input}
              defaultValue={data?.phone}
              onChange={(e) =>
                setDataUpdate({ ...dataUpdate, phone: e.target.value })
              }
            />
          ) : (
            <Typography.Text>{data?.phone}</Typography.Text>
          )}
        </Col>

        <Divider />

        <Col span={12}>
          <Typography.Text>Ngày sinh:</Typography.Text>
        </Col>
        <Col span={12}>
          {isSetting ? (
            <DatePicker
              styles={styles.datePicker}
              className="w-full!"
              format="DD/MM/YYYY"
              disabledDate={disabledDate}
              defaultValue={
                data?.dateOfBirth && data?.monthOfBirth && data?.yearOfBirth
                  ? dayjs(
                      `${data?.yearOfBirth}-${data?.monthOfBirth}-${data?.dateOfBirth}`,
                      "YYYY-MM-DD",
                    )
                  : undefined
              }
              onChange={(date) => {
                if (date) {
                  setDataUpdate({
                    ...dataUpdate,
                    birthDay: date.format("YYYY-MM-DD"),
                  });
                }
              }}
            />
          ) : (
            <Typography.Text>
              {data?.dateOfBirth}/{data?.monthOfBirth}/{data?.yearOfBirth} (
              {renderOld(data?.yearOfBirth)} tuổi)
            </Typography.Text>
          )}
        </Col>
        <Divider />

        <Col span={12}>
          <Typography.Text>Ngày tham gia:</Typography.Text>
        </Col>
        <Col span={12}>
          <Typography.Text>{formatDate(data?.createdAt)}</Typography.Text>
        </Col>
        <Divider />

        <Col span={12}>
          <Typography.Text>Ngày cập nhật:</Typography.Text>
        </Col>
        <Col span={12}>
          <Typography.Text>{formatDate(data?.updatedAt)}</Typography.Text>
        </Col>
        <Divider />

        <Col span={12}>
          <Typography.Text>Trạng thái:</Typography.Text>
        </Col>
        <Col span={12}>
          <RenderStatusUser status={data?.status} />
        </Col>
      </Row>
    </Flex>
  );
};

export default ProfileInfo;
