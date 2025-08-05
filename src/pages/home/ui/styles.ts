import styled from "styled-components";

const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  padding: 20px;
  margin: 0 auto;
`;

const DeviceCard = styled.div<{ $isOffline: boolean;}>`
  background-color: #fff;
  border-radius: 8px;
  box-shadow: ${({theme}) => theme.shadow.sm};
  max-width: 500px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  border: 1px solid ${({$isOffline, theme}) => ($isOffline ? theme.colors.red : theme.colors.green)};
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
  }
`;

const DeviceName = styled.h3`
  color: ${({theme}) => theme.colors.black};
  font-size: ${({theme}) => theme.fontSizes.large};
  white-space: nowrap;
`;

const DeviceDetail = styled.p`
  color: ${({theme}) => theme.colors.gray};
  font-size: ${({theme}) => theme.fontSizes.medium};
  white-space: nowrap;
  
`;


export const S = {
  GalleryContainer,
  DeviceCard,
  DeviceName,
  DeviceDetail,
}
