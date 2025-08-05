// package
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from '@/shared/consts/path-name';

// type
type ErrorType = "SENSOR_OFFLINE" | "ODOR_THRESHOLD";

type CensorItem = {
  error_idx: number;
  error_type: ErrorType;
  created_at: string;
  device: {
    device_idx: number;
    device_id: number;
    device_name: number;
    location: string;
    device_status: string;
    is_deleted: boolean;
  };
  device_data?: {
    odor_status: string;
    data: number;
  };
};

type FetchResponse = {
  list: CensorItem[];
};

type GetCensorErrorLogReturn = {
  fetchData: FetchResponse;
};

/**
 * @Desc 센서 에러 기록 Api
 */
const useGetCensorErrorLog = (): GetCensorErrorLogReturn => {
  const navigate = useNavigate();

  const [fetchData, setFetchData] = useState<{ list: CensorItem[] }>({
    list: [],
  });
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/devices/errors`,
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
      setFetchStatus(response.status);
      setFetchData(jsonData);
    })();
  }, []);

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      default:
        alert("서버에러");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetCensorErrorLog };
