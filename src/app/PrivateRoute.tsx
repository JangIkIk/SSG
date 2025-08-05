// package
import { Outlet, Navigate } from "react-router-dom";
// layer
import { PATH } from "@/shared/consts/path-name";

/**
 * @Desc Private Route
 * @Access 사용자
 * @Need 세션스토리지의 token 여부만을 확인하고있으므로, 서버와의 token검증이 필요
 */
const PrivateRoute = () => {
  const token = sessionStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to={PATH.LOGIN} replace/>;
};

export default PrivateRoute;
