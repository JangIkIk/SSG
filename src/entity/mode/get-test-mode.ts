// package
import { useEffect, useState } from "react";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";

// type
type TestModeResponse = {
    isEnabled: boolean;
};

type GetTestModeReturn = {
  fetchData: TestModeResponse;
}

/**
 * @Desc 테스트 모드 조회Api
 */
const useGetTestMode = (): GetTestModeReturn => {

  const [fetchData, setFetchData] = useState<TestModeResponse>({isEnabled: false});
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(`${import.meta.env.VITE_API_URL}/test-mode`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        setFetchStatus(response.status);
        return;
      }

      const jsonData: TestModeResponse = await response.json();
      setFetchStatus(response.status);
      setFetchData(jsonData);
    })();
  }, []);

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        break;
      default:
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { fetchData } ;
};

export { useGetTestMode };
