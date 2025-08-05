// package
import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
// slice
import { S } from "./styles";
// layer
import TitleLayout from "@/shared/ui/title-layout";
import { useGetDeviceInfo } from '@/entity/device/get-device-info';
import Button from "@/shared/ui/button";
import type { DeviceInfo } from '@/entity/device/types';
import { usePutDevice } from '@/entity/device/put-device';

/**
 * @Desc 디바이스 수정 Page
 */
function DeviceEdit() {
   const initData:DeviceInfo = {
    idx: 0,
    device_id: '',
    device_name: '',
    phone_number: '',
    location: '',
    device_status: "OFFLINE",
    created_at: '',
    notes: '',
    is_deleted: false
  }

  const navigate = useNavigate();
  const { fetchData } = useGetDeviceInfo();
  const { submitDevice } = usePutDevice();

  const [deviceForm, setDeviceForm] = useState<DeviceInfo>(initData);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
      setDeviceForm(prevFormData => ({
        ...prevFormData,
        [name]: value,
      }));
    };

  useEffect(() => {
    if (fetchData) {
      setDeviceForm(fetchData);
    }

  }, [fetchData]);

  return (
    <TitleLayout title="디바이스 수정">
      <S.DeviceEditLayout>
        { deviceForm && <form
          className="_form"
          onSubmit={(event) => {
            event.preventDefault();
            submitDevice(deviceForm)
          }}
        >
          {/* 디바이스 식별값__________ */}
          <div>
            <label className="_label" htmlFor="device_id">
              식별값
            </label>
            <input
              id="device_id"
              name="device_id"
              type="text"
              className="_input"
              placeholder="식별값은 1 ~ 50자 입니다"
              value={deviceForm.device_id}
              onChange={handleChange}
            />
          </div>

          {/* 디바이스 이름___________ */}
          <div>
            <label className="_label" htmlFor="device_name">
              이름
            </label>
            <input
              id="device_name"
              name="device_name"
              type="text"
              className="_input"
              placeholder="이름은 1 ~ 50자 입니다"
              value={deviceForm.device_name}
              onChange={handleChange}
            />
          </div>

          {/* 디바이스 위치_________ */}
          <div>
            <label className="_label" htmlFor="location">
              위치
            </label>
            <input
              id="location"
              name="location"
              type="text"
              className="_input"
              placeholder="위치는 1 ~ 50자 입니다"
              value={deviceForm.location}
              onChange={handleChange}
            />
          </div>

          {/* 담당자 번호________ */}
          <div>
            <label className="_label" htmlFor="phone_number">
              연락처
            </label>
            <input
              id="phone_number"
              name="phone_number"
              type="text"
              className="_input"
              placeholder="-를 제외하고 입력해주세요 ex)010xxxxXXXX"
              value={deviceForm.phone_number}
              onChange={handleChange}
            />
          </div>

          {/* 디바이스 비고________ */}
          <div>
            <label className="_label" htmlFor="notes">
              비고
            </label>
            <input
              id="notes"
              name="notes"
              type="text"
              className="_input"
              placeholder="설명을 입력하세요"
              value={deviceForm.notes}
              onChange={handleChange}
            />
          </div>

          {/* submit Button */}
          <div className="_buttonWrapper _buttonWrapper_right">
            <Button type="submit" onClick={() => navigate(-1)}>
              뒤로가기
            </Button>
            <Button type="submit">수정</Button>
          </div>
        </form>}
      </S.DeviceEditLayout>
    </TitleLayout>
  );
}

export default DeviceEdit;
