// package
import { useEffect, useState } from "react";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";

// type
type PutTestModeProps = {
  onSuccessCallback: () => void;
};

type submitTestModeFun = (testMode: boolean) => void;

type PutTestModeReturn = {
  submitTestMode: submitTestModeFun;
};

/**
 * @Desc 테스트 모드 변경Api
 */
const usePutTestMode = (props?: PutTestModeProps): PutTestModeReturn => {
  const { onSuccessCallback } = props || {};
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const submitTestMode: submitTestModeFun = async (devicesInfo) => {
    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    const response = await fetch(`${import.meta.env.VITE_API_URL}/test-mode`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ isEnabled: devicesInfo }),
    });

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        if (onSuccessCallback) onSuccessCallback();
        break;
      case 400:
        alert("boolean");
        break;
      default:
        alert("서버에러로 인해 테스토므드를 활성화 할수 없습니다.");
    }

    setFetchStatus(null);
  }, [fetchStatus]);

  return { submitTestMode };
};

export { usePutTestMode };
