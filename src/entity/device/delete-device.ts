// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from '@/shared/consts/path-name';

// type
type DeleteDeviceFun = (device_id: number) => void;

type DeleteDeviceReturn = {
  deleteDevice: DeleteDeviceFun;
};

/**
 * @Desc 디바이스 삭제 Api
 * @Access 사용자
 */
const useDeleteDevice = (): DeleteDeviceReturn => {
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const { getToken } = TokenKeep();

  const navigate = useNavigate();

  const deleteDevice: DeleteDeviceFun = async (device_id) => {
    const token = getToken();
    if (!token) return alert("관리자 정보를 확인해주세요.");

    const isConfirm = confirm("삭제하시겠습니까?");

    if (!isConfirm) return;

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/devices/${device_id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;
    switch (fetchStatus) {
      case 200:
        navigate(0);
        break;
      case 400:
        alert("센서를 삭제할수가 없습니다.");
        break;
      case 401:
        navigate(PATH.LOGIN);
        break;
      case 404:
        alert("존재하지 않는 센서입니다.");
        break;
      default:
        alert("서버 에러");
    }
  }, [fetchStatus]);

  return { deleteDevice };
};

export { useDeleteDevice };
