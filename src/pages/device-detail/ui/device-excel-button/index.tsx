// package
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
// slice
import { excelExport } from '../../lib/excel-export';
// layer
import { useGetDeviceExcel } from '@/entity/device/get-device-excel';
import Button from '@/shared/ui/button';


function DeviceExcelButton(){
    
    const { submitDeviceExcel, fetchData } = useGetDeviceExcel();
    const {device_id} = useParams();
    
    useEffect(()=>{
        if(fetchData){
            const { device_id, device_name, phone_number, location, device_status, created_at } = fetchData.device;
            const header = {device_id,device_name,phone_number,location,device_status,created_at}
            excelExport(header, fetchData.list, "디바이스정보.xlsx");
        }
    },[fetchData])

    if(!device_id) return null;
    
    return <Button variant="outline" onClick={() => submitDeviceExcel(device_id)}>파일저장</Button>
}

export { DeviceExcelButton };