// 디바이스 정보
type DeviceInfo = {
  idx: number;
  device_id: string;
  device_name: string;
  phone_number: string;
  location: string;
  device_status: "ONLINE" | "OFFLINE";
  created_at: string;
  notes: string;
  is_deleted: boolean;
} & {};

type DeviceData = {
  data: number;
  created_at: string;
}

export type { DeviceInfo, DeviceData };
