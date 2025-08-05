// package
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
// slice
import { S } from "./styles";
// layer
import { TokenKeep } from "@/shared/utils/token-keep";
import { PATH } from "@/shared/consts/path-name";
import Button from "@/shared/ui/button";
import { useGetDeviceDetect } from '@/entity/device/get-device-detect';
import { usePutDeviceDetect } from '@/entity/device/put-device-detect';
import { useGetTestMode } from '@/entity/mode/get-test-mode';
import { usePutTestMode } from "@/entity/mode/put-test-mode";

/**
 * @Desc Aside 메뉴리스트
 */
const AsideNav = () => {
  const navigate = useNavigate();
  const { removeToken } = TokenKeep();

  const [isModal, setIsModal] = useState(false);
  const detectRef = useRef<HTMLInputElement>(null);
  const toggleModal = () => setIsModal(!isModal);
  const { fetchData: detectCount} = useGetDeviceDetect();
  const { submitDeviceDetect } = usePutDeviceDetect({onSuccessCallback: toggleModal});

  const [isTestMode, setIsTestMode] = useState<boolean>(false);
  const changeTestMode = () => {
    setIsTestMode(!isTestMode);
  }
  const { fetchData } = useGetTestMode();
  const { submitTestMode } = usePutTestMode({onSuccessCallback: changeTestMode});
  useEffect(()=>{
    if(fetchData){
      setIsTestMode(fetchData.isEnabled);
    }
  },[fetchData])
  
  return (
    <>
      <S.AsideContainer>
        <div>
          <div className="_nav-list">
            <h3 className="_title">센서</h3>
            <NavLink to={PATH.HOME}>실시간 센서 현황</NavLink>
            <NavLink to={PATH.CENSOR_ERROR_LOG}>센서 에러 기록</NavLink>
          </div>
          <div className="_nav-list">
            <h3 className="_title">디바이스</h3>
            <NavLink to={PATH.DEVICE_LIST}>디바이스 조회</NavLink>
            <NavLink to={PATH.DEVICE_CREATE}>디바이스 등록</NavLink>
          </div>
          <div className="_nav-list">
            <h3 className="_title">악취</h3>
            <NavLink to={PATH.THRESHOLD_CREATE}>악취 수치 변경</NavLink>
          </div>
        </div>

        <div className="button-list">
          <Button
            fullWidth
            variant="outline"
            extraPadding="8px"
            size="small"
            onClick={toggleModal}
          >
            감지횟수 설정
          </Button>
          <Button variant={isTestMode ? "primary" : "outline"} extraPadding="8px" size="small" fullWidth onClick={() => submitTestMode(!isTestMode)}>
            {isTestMode ? "테스트모드 ON" : "테스트모드 OFF"}
          </Button>
          <Button
            extraPadding="8px"
            size="small"
            variant="outline"
            fullWidth
            onClick={() => {
              removeToken();
              navigate(PATH.LOGIN);
            }}
          >
            로그아웃
          </Button>
        </div>
      </S.AsideContainer>

      {isModal && (
        <S.DetectSetting>
          <div className="_detect-form">
            <h1>감지 횟수 설정</h1>
            <input type="text" defaultValue={detectCount.alert_limit} ref={detectRef}/>
            <div className="_button-wrap">
              <Button onClick={() => submitDeviceDetect(detectRef?.current?.value)}>변경</Button>
              <Button variant="outline" onClick={toggleModal}>취소</Button>
            </div>
          </div>
        </S.DetectSetting>
      )}
    </>
  );
};

export default AsideNav;
