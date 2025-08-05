// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";

// type
type DeviceItem = {
  data: number
  device_id: string;
  device_idx: number;
  device_name: string;
  device_status: "ONLINE" | "OFFLINE";
  iaq_state: "err" | "excellent" | "good" | "moderate" | "poor" | "very_poor";
  location: number;
  phone_number: string;
};

type FetchResponse = {
  list: DeviceItem[];
};

type GetDevicesRealTimeReturn = {
  fetchData: FetchResponse;
};

/**
 * @Desc 실시간 센서 Api
 */
const useGetCensorRealTime = (): GetDevicesRealTimeReturn => {
  const navigate = useNavigate();

  const [fetchData, setFetchData] = useState<{ list: DeviceItem[] }>({
    list: [],
  });
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    const fetchDataInterval = async () => {
      const token = getToken();
      if (!token) {
        alert("관리자 정보를 확인해주세요.");
        return;
      }
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/devices/realtime`,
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
    };

    fetchDataInterval();
    const intervalId = setInterval(fetchDataInterval, 1800000);

    return () => clearInterval(intervalId);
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
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetCensorRealTime };
