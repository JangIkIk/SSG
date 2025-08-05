// package
import { useEffect, useState } from "react";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";

// type
type FetchResponse = {
    alert_limit: number;
};

type GetDeviceDetectReturn = {
  fetchData: FetchResponse;
};

/**
 * @Desc 디바이스 감지 횟수 조회 Api
 */
const useGetDeviceDetect = (): GetDeviceDetectReturn => {
  const [fetchData, setFetchData] = useState<FetchResponse>({alert_limit: 0});
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/devices/alert-limit`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        setFetchStatus(response.status);
        return;
      }

      const jsonData: FetchResponse = await response.json();
      setFetchData(jsonData);
      setFetchStatus(response.status);
    })();
  }, []);


  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        break;
      default:
        alert("서버에러로 인해 감지횟수 조회를 할수 없습니다.");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetDeviceDetect };
