// package
import { useNavigate } from 'react-router-dom';
// slice
import { S } from './styles';
// layer
import TitleLayout from '@/shared/ui/title-layout';
import { useGetCensorRealTime } from '@/entity/censor/get-censor-realtime';

/**
 * @Desc 실시간 센서 현황 Page
 * @Access 관리자
*/
const Home = () => {
  const navigate = useNavigate();
  const { fetchData } = useGetCensorRealTime();

  return (
    <TitleLayout title='실시간 센서 현황'>
      <S.GalleryContainer>
      {fetchData.list.map((censor) => {
        const isOffline = censor.device_status === 'OFFLINE';

        return (
          <S.DeviceCard key={censor.device_idx} $isOffline={isOffline} onClick={()=>{
            navigate(`/device/${censor.device_idx}/detail`)
          }}>
            <S.DeviceName>{censor.device_name}</S.DeviceName>
            <S.DeviceDetail>
              <strong>식별값:</strong> {censor.device_id}
            </S.DeviceDetail>
            <S.DeviceDetail>
              <strong>악취여부:</strong> {censor.data}
            </S.DeviceDetail>
            <S.DeviceDetail>
              <strong>단계:</strong> {censor.iaq_state}
            </S.DeviceDetail>
            <S.DeviceDetail>
              <strong>위치:</strong> {censor.location}
            </S.DeviceDetail>
            <S.DeviceDetail>
              <strong>상태:</strong> {censor.device_status}
            </S.DeviceDetail>
            <S.DeviceDetail>
              <strong>담당자 번호:</strong> {censor.phone_number}
            </S.DeviceDetail>
          </S.DeviceCard>
        );
      })}
    </S.GalleryContainer>
    </TitleLayout>
  );
};

export default Home;