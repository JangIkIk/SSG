// package
import { useEffect, useState } from "react";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";

// type
type PutDeviceDetectProps = {
  onSuccessCallback: () => void;
}

type submitDeviceDetectFun = (detectCount?: string) => void;

type PutDeviceDetectReturn = {
  submitDeviceDetect: submitDeviceDetectFun;
};

/**
 * @Desc 디바이스 감지 횟수 설정 Api
 */
const usePutDeviceDetect = (props?: PutDeviceDetectProps): PutDeviceDetectReturn => {
  const { onSuccessCallback } = props || {};
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const submitDeviceDetect: submitDeviceDetectFun = async (detectCount) => {
     if (!detectCount) {
      alert("감지 횟수를 입력해주세요.");
      return;
    }

     if (!/^\d+$/.test(detectCount) || parseInt(detectCount, 10) <= 0) {
      alert("감지 횟수는 1 이상의 숫자만 입력 가능합니다.");
      return;
    }

    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");
    
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/devices/alert-limit`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          alert_limit: detectCount
        }),
      }
    );

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        if (onSuccessCallback) onSuccessCallback();
        window.location.reload()
        break;
      case 400:
        alert("1이상의 숫자만 입력이 가능합니다.");
        break;
      default:
        alert("수정을 실패하였습니다.");
    }
  }, [fetchStatus]);

  return { submitDeviceDetect };
};

export { usePutDeviceDetect };
