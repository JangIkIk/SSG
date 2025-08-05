// package
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// layer
import { TokenKeep } from '@/shared/utils/token-keep';

// type
type LoginRequest = {
  userId: string;
  userPassword: string;
};
type LoginResponse = {
  token: string;
};

/**
 * @Desc 로그인 API
*/
const usePostLogin = () => {

  const [fetchData, setFetchData] = useState<LoginResponse | null>(null);
  const [fetchStatus, setFetchStatus] = useState<number | null>(null);

  const navigate = useNavigate();
  
  const { setToken } = TokenKeep();

  const submitLogin = async (data: LoginRequest) => {
    const { userId, userPassword } = data;
    // 프론트 예외처리 필요

    const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: userId,
        password: userPassword,
      }),
    });

    if (!response.ok) {
      setFetchStatus(response.status);
      return;
    }

    const jsonData = await response.json();
    setFetchData(jsonData);
    setFetchStatus(response.status);
  };

  useEffect(() => {
    if (!fetchStatus) return;

    switch (fetchStatus) {
      case 200:
        if (fetchData) {
          setToken(fetchData.token)
        }
        navigate("/");
        break;
      case 400:
        alert("아이디 와 비밀번호를 확인해주세요.");
        break;
      case 404:
        alert("존재하지 않는 계정입니다.");
        break;
      default:
        alert("로그인 할 수 없습니다.");
    }
  }, [fetchStatus]);

  return submitLogin;
};

export { usePostLogin };
