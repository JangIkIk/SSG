import styled from "styled-components";

const DeviceInfoCardLayout = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin-bottom: 20px;
  border: 1px solid ${({ theme }) => theme.colors.gray};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};

  ._cnesor-box {
    display: flex;
    justify-content: space-between;
    text-align: center;
  }

  ._device-info {
    display: flex;
    flex-direction: column;
    gap: 12px;
    color: ${({ theme }) => theme.colors.gray};
    & > span {
      color: black;
    }
  }
`;

export const S = {
    DeviceInfoCardLayout,
}
