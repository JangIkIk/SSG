// package
import { useState, type ChangeEvent } from "react";
// slice
import { S } from "./styles";
// layer
import TitleLayout from "@/shared/ui/title-layout";
import Button from "@/shared/ui/button";
import { usePostDevice } from "@/entity/device/post-device";

/**
 * @Desc 디바이스 등록 Page
 * @Access 관리자
 */
function DeviceCreate() {
  const initData = {
    device_id: "",
    device_name: "",
    location: "",
    phone_number: "",
    notes: "",
  }

  const [deviceForm, setDeviceForm] = useState(initData)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {

  const { name, value } = e.target;
    setDeviceForm(prevFormData => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const resetFormFields = () => setDeviceForm(initData);

  const { createDevice } = usePostDevice({onSuccessCallback:resetFormFields});

  return (
    <TitleLayout title="디바이스 등록">
      <S.DeviceCreateLayout>
        <form
          className="_form"
          onSubmit={(event) => {
            event.preventDefault();
            createDevice(deviceForm)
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
            <Button type="submit">추가</Button>
          </div>

        </form>
      </S.DeviceCreateLayout>
    </TitleLayout>
  );
}

export default DeviceCreate;
