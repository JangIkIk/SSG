// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";

// type
type PostDeviceProps = {
  onSuccessCallback: () => void;
};

type PostDeviceRequest = {
  device_id: string;
  device_name: string;
  location: string;
  phone_number: string;
  notes: string;
};

type CreateDeviceFun = (deviceInfo: PostDeviceRequest) => void;

type PostDeviceReturn = {
  createDevice: CreateDeviceFun;
};

/**
 * @Desc 디바이스 등록 Api
 * @Access 관리자
 */
const usePostDevice = (props?: PostDeviceProps): PostDeviceReturn => {
  const navigate = useNavigate();

  const { onSuccessCallback } = props || {};
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const createDevice: CreateDeviceFun = async (devicesInfo) => {
    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    const { device_id, device_name, location, phone_number, notes } = devicesInfo;

    const regexText = /^(?!\s*$).{1,50}$/;
    const regexPhone = /^010-?([0-9]{3,4})-?([0-9]{4})$/
    if (!regexText.test(device_id))
      return alert("디바이스 식별값은 1 ~ 50자 입니다");
    if (!regexText.test(device_name))
      return alert("디바이스 이름은 1 ~ 50자 입니다");
    if (!regexText.test(location))
      return alert("디바이스 위치는 1 ~ 50자 입니다");
    if (!regexPhone.test(phone_number))
      return alert("번호는 010xxxxXXXX 형식입니다.");

    const response = await fetch(`${import.meta.env.VITE_API_URL}/devices`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        device_id,
        device_name,
        location,
        phone_number,
        notes,
      }),
    });

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        alert("등록되었습니다.");
        if (onSuccessCallback) onSuccessCallback();
        break;
      case 400:
        alert("등록정보를 다시확인해주세요.");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      case 409:
        alert("이미 존재합니다.");
        break;
      default:
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { createDevice };
};

export { usePostDevice };
