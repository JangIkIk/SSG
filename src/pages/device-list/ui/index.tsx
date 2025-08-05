// package
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
// slice
import { S } from "./styles";
// layer
import TitleLayout from "@/shared/ui/title-layout";
import Button from "@/shared/ui/button";
import { useGetDeviceList } from "@/entity/device/get-device-list";
import { useDeleteDevice } from '@/entity/device/delete-device';

/**
 * @Desc 디바이스 조회 Page
 */
function DeviceList() {
  const navigate = useNavigate();
  const { fetchData } = useGetDeviceList();
  const { deleteDevice } = useDeleteDevice();

  return (
    <TitleLayout title="디바이스 조회">
      <S.DeviceListLayout>
        <table className="_table">
          <thead className="_thead">
            <tr>
              <th className="_thead-th">디바이스 식별값</th>
              <th className="_thead-th">디바이스 이름</th>
              <th className="_thead-th">디바이스 위치</th>
              <th className="_thead-th">상태</th>
              <th className="_thead-th">담당자 번호</th>
              <th className="_thead-th">등록 날짜</th>
              <th className="_thead-th" />
            </tr>
          </thead>
          <tbody>
            {fetchData &&
              fetchData?.list?.map((device) => (
                <tr key={device.idx} className="_tbody-tr">
                  <td className="_tbody-td">{device.device_id}</td>
                  <td className="_tbody-td">{device.device_name}</td>
                  <td className="_tbody-td">{device.location}</td>
                  <td className="_tbody-td">
                    <S.DeviceStatus
                      $device_status={
                        device.device_status === "ONLINE" ? false : true 
                      }
                    >
                      {device.device_status === "ONLINE" ? "ONLINE" : "OFFLINE"}
                    </S.DeviceStatus>
                  </td>
                  <td className="_tbody-td">{device.phone_number}</td>
                  <td className="_tbody-td"> { dayjs(device.created_at).format("YYYY-MM-DD")} </td>
                  <td className="_tbody-td _tbody-td_gap">
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => navigate(`/device/${device.idx}/detail`)}
                    >
                      상세보기
                    </Button>
                    <Button
                      variant="outline"
                      size="small"
                      onClick={() => navigate(`/device/${device.idx}/edit`)}
                    >
                      수정
                    </Button>
                    <Button variant="danger" size="small" onClick={() => deleteDevice(device.idx)}>
                      삭제
                    </Button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </S.DeviceListLayout>
    </TitleLayout>
  );
}

export default DeviceList;
