// package
import dayjs from "dayjs";
// slice
import { S } from "./styles";
// layer
import { useGetDeviceInfo } from '@/entity/device/get-device-info';

/**
 * @Desc 디바이스 정보 카드
 */
function DeviceInfoCard() {
  const { fetchData } = useGetDeviceInfo();

  if(!fetchData){
    return <div>로딩중입니다..</div>
  }
  return (
    <S.DeviceInfoCardLayout>      
      <div className="_cnesor-box">
        <div className="_device-info">
          <div>식별값</div>
          <span>{fetchData.device_id}</span>
        </div>
        <div className="_device-info">
          <div>이름</div>
          <span>{fetchData.device_name}</span>
        </div>
        <div className="_device-info">
          <div>위치</div>
          <span>{fetchData.location}</span>
        </div>
        <div className="_device-info">
          <div>상태</div>
          <span>{fetchData.device_status}</span>
        </div>
        <div className="_device-info">
          <div>연락처</div>
          <span>{fetchData.phone_number}</span>
        </div>
        <div className="_device-info">
          <div>등록날짜</div>
          <span>{dayjs(fetchData.created_at).format("YYYY-MM-DD HH:mm")}</span>
        </div>
      </div>
    </S.DeviceInfoCardLayout>
  );
}

export default DeviceInfoCard;
