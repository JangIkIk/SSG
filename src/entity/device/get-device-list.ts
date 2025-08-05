// package
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from '@/shared/consts/path-name';

// type
type DeviceItem = {
  idx: number;
  device_id: string;
  device_name: string;
  location: string;
  phone_number: string;
  device_status: "ONLINE" | "OFFLINE";
  created_at: string;
};

type DeviceListResponse = {
  list: DeviceItem[];
};

type GetDeviceListReturn = {
  fetchData: DeviceListResponse;
};

/**
 * @Desc 디바이스 목록 Api
 * @Access 사용자
 */
const useGetDeviceList = (): GetDeviceListReturn => {
  const navigate = useNavigate();

  const [fetchData, setFetchData] = useState<DeviceListResponse>({ list: [] });
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(`${import.meta.env.VITE_API_URL}/devices`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        setFetchStatus(response.status);
        return;
      }

      const jsonData: DeviceListResponse = await response.json();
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
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetDeviceList };
