// package
import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";

// type
type DeviceInfo = {
  idx: number;
  device_id: string;
  device_name: string;
  location: string;
  device_status: "ONLINE" | "OFFLINE";
  created_at: string;
};

type DeviceData = {
  data: number;
  created_at: string;
};

type FetchResponse = {
  maxPage: number;
  device: DeviceInfo[];
  list: DeviceData[];
};

type GetDeviceTableReturn = {
  fetchData: FetchResponse | null;
};

/**
 * @Desc 디바이스 상세보기 표 api
 */
const useGetDeviceTable = (): GetDeviceTableReturn => {
  const navigate = useNavigate();

  const [fetchData, setFetchData] = useState<FetchResponse | null>(null);
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { device_id } = useParams<{ device_id: string }>();
  const [searchParams] = useSearchParams();
  const page = searchParams.get("page");

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");
      const currentPage = page ?? "1";

      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL
        }/devices/${device_id}/table?page=${currentPage}`,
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
  }, [device_id, page]);

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        break;
      case 400:
        alert("센서 id or 개수를 초과했습니다.");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      case 404:
        alert("존재하지 않는 센서입니다");
        break;
      default:
        alert("데이터를 불러올수 없습니다");
    }
  }, [fetchStatus]);

  return { fetchData };
};

export { useGetDeviceTable };
