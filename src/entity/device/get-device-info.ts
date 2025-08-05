// package
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
// slice
import type { DeviceInfo } from "./types";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from '@/shared/consts/path-name';

// type
type FetchResponse = DeviceInfo;

type GetDeviceTableReturn = {
  fetchData: DeviceInfo | null;
};

/**
 * @Desc 디바이스 상세보기 Api
 */
const useGetDeviceInfo = (): GetDeviceTableReturn => {
  const [fetchData, setFetchData] = useState<DeviceInfo | null>(null);
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { device_id } = useParams<{ device_id: string }>();

  const { getToken } = TokenKeep();

  const navigate = useNavigate();

  useEffect(() => {
    if (!device_id) return;
    (async () => {
      setFetchStatus(null);
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/devices/${device_id}`,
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
  }, [device_id]);

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        break;
      case 400:
        alert("잘못된 요청입니다");
        navigate("/device");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      case 404:
        alert("존재하지 않는 센서입니다");
        navigate("/device");
        break;
      default:
        alert("데이터를 불러올수 없습니다");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetDeviceInfo };
