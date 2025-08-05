// package
import { useState } from "react";
// slice
import { S } from "./styles";
import CensorTable from "./device-table";
import MyLineChart from "./device-graph";
import DeviceInfoCard from "./device-info-card";
import { DeviceExcelButton } from './device-excel-button';

// layer
import TitleLayout from "@/shared/ui/title-layout";
import Button from "@/shared/ui/button";

/**
 * @Desc 디바이스 상세보기 Page
 */
function CensorDetail() {
  const [selectTab, setSelectTab] = useState<number>(0);

  const tabs = [
    {
      id: 0,
      name: "표",
      component: <CensorTable/>,
    },
    {
      id: 1,
      name: "그래프",
      component: <MyLineChart />
    },
  ];

  return (
    <TitleLayout title="디바이스 상세 정보">
      <S.SensorDetailLayout>
        <S.ButtonTab>
          {tabs.map((value) => (
            <Button
            key={value.id}
            variant={value.id === selectTab ? "primary" : "outline"}
            onClick={() => setSelectTab(value.id)}
            >
              {value.name}
            </Button>
          ))}
          <DeviceExcelButton/>
        </S.ButtonTab>
        
        <DeviceInfoCard/>

        <div className="_device-content">{tabs[selectTab].component}</div>
      </S.SensorDetailLayout>
    </TitleLayout>
  );
}

export default CensorDetail;
