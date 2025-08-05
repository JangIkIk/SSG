// package
import { useState, useEffect } from "react";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import type { DeviceInfo, DeviceData } from "./types";

// type
type FetchResponse = {
  device: DeviceInfo;
  list: DeviceData[];
};

type GetSubmitDeviceExcelFun = (device_id: string) => void;

type GetDeviceTableReturn = {
  submitDeviceExcel: GetSubmitDeviceExcelFun;
  fetchData: FetchResponse | null;
};

/**
 * @Desc 디바이스 엑셀 데이터 api
 */
const useGetDeviceExcel = (): GetDeviceTableReturn => {
  const [fetchData, setFetchData] = useState<FetchResponse | null>(null);
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const submitDeviceExcel: GetSubmitDeviceExcelFun = async (device_id) => {

    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/devices/${device_id}/excel`,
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
  };

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        break;
      case 400:
        alert("센서 idx는 숫자만 가능합니다");
        break;
      case 404:
        alert("존재하지 않는 센서입니다");
        break;
      default:
        alert("데이터를 불러올수 없습니다");
    }
  }, [fetchStatus]);

  return { submitDeviceExcel, fetchData };
};

export { useGetDeviceExcel };
