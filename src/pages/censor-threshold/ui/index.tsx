// package
import { useEffect, useState, type ChangeEvent } from "react";
// slice
import { S } from "./styles";
// layer
import TitleLayout from "@/shared/ui/title-layout";
import Button from "@/shared/ui/button";
import { usePutThresholds } from '@/entity/thresholds/put-thresholds';
import { useGetThresholdsList } from '@/entity/thresholds/get-thresholds-list';
import type { ThresholdsList } from '@/entity/thresholds/types';

/**
 * @Desc 악취 수치 변경 Page
 * @Access 관리자
 */
function CensorThreshold() {
  const initData = {
    excellent_max: 0,
    good_max: 0,
    moderate_max: 0,
    poor_max: 0,
  }

  const [smellStep, setSmellStep] = useState<ThresholdsList>(initData);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  
    const { name, value } = e.target;
      setSmellStep(prevFormData => ({
        ...prevFormData,
        [name]: value,
      }));
    };

  
  const { fetchData } = useGetThresholdsList();
  const { submitThresholds } = usePutThresholds();
  
  useEffect(()=>{
    if(fetchData) setSmellStep(fetchData); 
  },[fetchData])
  
  return (
    <TitleLayout title="악취 수치 변경">
      <S.CensorThresholdLayout>
        <form className="_form" onSubmit={(event) => {
          event.preventDefault();
          submitThresholds(smellStep);
        }}>
          <div>
            <label className="_label" htmlFor="excellent_max">
              1단계 - Excellent
            </label>
            <input
              className="_input"
              id="excellent_max"
              name="excellent_max"
              type="text"
              value={smellStep.excellent_max}
              min={1}
              onChange={handleChange}
              placeholder="악취 단위를 입력해주세요"
            />
          </div>

          <div>
            <label className="_label" htmlFor="good_max">
              2단계 - Good
            </label>
            <input
              className="_input"
              id="good_max"
              name="good_max"
              type="text"
              value={smellStep.good_max}
              min={1}
              onChange={handleChange}
              placeholder="악취 단위를 입력해주세요"
            />
          </div>
          <div>
            <label className="_label" htmlFor="moderate_max">
              3단계 - Moderate
            </label>
            <input
              className="_input"
              id="moderate_max"
              name="moderate_max"
              type="text"
              value={smellStep.moderate_max}
              min={1}
              onChange={handleChange}
              placeholder="악취 단위를 입력해주세요"
            />
          </div>
          <div>
            <label className="_label" htmlFor="poor_max">
              4단계 - Poor
            </label>
            <input
              className="_input"
              id="poor_max"
              name="poor_max"
              type="text"
              value={smellStep.poor_max}
              min={1}
              onChange={handleChange}
              placeholder="악취 단위를 입력해주세요"
            />
          </div>

          <div className="_buttonWrapper _buttonWrapper_right">
            <Button type="submit">변경</Button>
          </div>
        </form>
      </S.CensorThresholdLayout>
    </TitleLayout>
  );
}

export default CensorThreshold;
