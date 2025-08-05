// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";
import type { ThresholdsList } from './types';

// type
type createThresholdsFun = (thresholdsList: ThresholdsList) => void;

type PutThresholdsReturn = {
  submitThresholds: createThresholdsFun;
};

/**
 * @Desc 악취 수치 변경 Api
 */
const usePutThresholds = (): PutThresholdsReturn => {
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const navigate = useNavigate();

  const { getToken } = TokenKeep();

  const submitThresholds: createThresholdsFun = async (thresholdsList) => {
    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    // 숫자 외 입력 방지
    for (const key of Object.keys(thresholdsList) as Array<keyof ThresholdsList>) {
      const value = thresholdsList[key];

      if (!/^\d+$/.test(`${value}`)) {
        alert(`'${key}' 값은 숫자만 입력 가능합니다. 현재 값: ${value}`);
        return;
      }
    }

    const response = await fetch(`${import.meta.env.VITE_API_URL}/thresholds`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(thresholdsList),
    });

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        alert("등록되었습니다.");
        navigate("/");
        break;
      case 400:
        alert("1개이상의 숫자가 필요합니다.");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      default:
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { submitThresholds };
};

export { usePutThresholds };
