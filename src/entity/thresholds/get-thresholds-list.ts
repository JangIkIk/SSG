// package
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from '@/shared/consts/path-name';
import type { ThresholdsList } from './types';

// type
type ThresholdsListResponse = ThresholdsList;

type GetThresholdsListReturn = {
  fetchData: ThresholdsList | null;
}

/**
 * @Desc 악취 리스트 Api
 * @Access 사용자
 */
const useGetThresholdsList = (): GetThresholdsListReturn => {
  const navigate = useNavigate();

  const [fetchData, setFetchData] = useState<ThresholdsListResponse | null>(null);
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  useEffect(() => {
    (async () => {
      const token = getToken();
      if (!token) return alert("관리자 정보를 확인해주세요.");

      const response = await fetch(`${import.meta.env.VITE_API_URL}/thresholds`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        setFetchStatus(response.status);
        return;
      }

      const jsonData: ThresholdsListResponse = await response.json();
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

  return { fetchData } ;
};

export { useGetThresholdsList };
