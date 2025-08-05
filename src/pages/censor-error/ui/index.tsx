// package
import dayjs from 'dayjs';
// slice
import { S } from './styles';
// layer
import TitleLayout from '@/shared/ui/title-layout';
import { useGetCensorErrorLog } from '@/entity/censor/get-censor-error-log';

/**
 * @Desc 센서 에러 기록 Page
*/
function CensorError() {
  const { fetchData } = useGetCensorErrorLog();
  
  return (
    <TitleLayout title="센서 에러 기록">
      <S.CensorErrorLayout>
        <table className="_table">
          <thead className="_thead">
            <tr>
              <th className="_thead-th">기록 IDX</th>
              <th className="_thead-th">발생 일시</th>
              <th className="_thead-th">센서 IDX</th>
              <th className="_thead-th">센서 식별값</th>
              <th className="_thead-th">센서이름</th>
              <th className="_thead-th">센서 물리적 위치</th>
              <th className="_thead-th">에러 유형</th>
            </tr>
          </thead>
          <tbody>
            {fetchData.list.map((errorLog) => (
              <tr key={errorLog.error_idx} className="_tbody-tr">
                <td className="_tbody-td">{errorLog.error_idx}</td>
                <td className="_tbody-td">{dayjs(errorLog.created_at).format("YYYY-MM-DD HH:mm")}</td>
                <td className="_tbody-td">{errorLog.device.device_idx}</td>
                <td className="_tbody-td">{errorLog.device.device_id}</td>
                <td className="_tbody-td">{errorLog.device.device_name}</td>
                <td className="_tbody-td">{errorLog.device.location}</td>
                <td className="_tbody-td">{errorLog.error_type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </S.CensorErrorLayout>
    </TitleLayout>
  );
}

export default CensorError;