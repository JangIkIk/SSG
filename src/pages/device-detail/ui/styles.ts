import styled from "styled-components";

const SensorDetailLayout = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.large};
  
  ._device-content {
    margin-top: 12px;
  }
`;

const ButtonTab = styled.div`
  margin-top: 12px;
  margin-bottom: 12px;
  display: flex;
  gap: 12px;
`;

export const S = {
  SensorDetailLayout,
  ButtonTab,
};
