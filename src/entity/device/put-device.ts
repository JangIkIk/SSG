// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// slice
import type { DeviceInfo } from "./types";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";

// type
type submitDeviceFun = (deviceInfo: DeviceInfo) => void;

type PutDeviceReturn = {
  submitDevice: submitDeviceFun;
};

/**
 * @Desc 디바이스 수정 Api
 * @Access 사용자
 */
const usePutDevice = (): PutDeviceReturn => {
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const navigate = useNavigate();

  const submitDevice: submitDeviceFun = async (devicesInfo) => {
    if (!devicesInfo) return;
    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    const { idx, device_id, device_name, location, phone_number, notes } = devicesInfo;

    const regexText = /^(?!\s*$).{1,50}$/;
    const regexPhone = /^010-?([0-9]{3,4})-?([0-9]{4})$/
    if (!regexText.test(device_id))
      return alert("디바이스 식별값은 1 ~ 50자 입니다");
    if (!regexText.test(device_name))
      return alert("디바이스 이름은 1 ~ 50자 입니다");
    if (!regexText.test(location))
      return alert("디바이스 위치는 1 ~ 50자 입니다");
    if (!regexPhone.test(phone_number))
      return alert("번호는 010xxxxXXXXX 형식입니다.");

    const response = await fetch(`${import.meta.env.VITE_API_URL}/devices/${idx}`,{
        method: "PUT",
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
      }
    );

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        alert("수정되었습니다.");
        navigate(-1);
        break;
      case 400:
        alert("수정 정보를 확인해주세요.");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      case 404:
        alert("존재하지 않는 디바이스입니다.");
        break;
      default:
        alert("수정을 실패하였습니다.");
    }
  }, [fetchStatus]);

  return { submitDevice };
};

export { usePutDevice };
