// package
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
// slice
import RootDefaultLayout from "./layout/root-default-layout/ui";
import PrivateRoute from "./PrivateRoute";
// layer
import Login from "@/pages/login/ui";
import Home from "@/pages/home/ui";
import DeviceList from "@/pages/device-list/ui";
import DeviceDetail from "@/pages/device-detail/ui";
import DeviceCreate from "@/pages/device-create/ui";
import DeviceEdit from "@/pages/device-edit/ui";
import CensorError from "@/pages/censor-error/ui";
import CensorThreshold from "@/pages/censor-threshold/ui";
import { PATH } from "@/shared/consts/path-name";
import NotFound from "@/pages/not-found/ui";

const Router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path={PATH.LOGIN} element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<RootDefaultLayout />}>
          <Route index element={<Home />} />
          <Route path={PATH.DEVICE_LIST} element={<DeviceList />} />
          <Route path={PATH.DEVICE_DETAIL} element={<DeviceDetail />} />
          <Route path={PATH.DEVICE_CREATE} element={<DeviceCreate />} />
          <Route path={PATH.DEVICE_EDIT} element={<DeviceEdit />} />
          <Route path={PATH.CENSOR_ERROR_LOG} element={<CensorError />} />
          <Route path={PATH.THRESHOLD_CREATE} element={<CensorThreshold />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </>
  )
);

export default Router;
