import styled from "styled-components";

const DeviceListLayout = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.medium};

  ._table {
    width: 100%;
  }

  ._thead {
    background-color: ${({ theme }) => theme.colors.gray}30;
    font-weight: bold;
  }

  ._thead-th {
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.md};
    color: ${({theme})=>theme.colors.black};
  }

  ._tbody-tr {
    cursor: pointer;
    &:nth-child(even) {
      background-color: ${({ theme }) => theme.colors.gray}10;
    }
    &:hover {
      background-color: ${({ theme }) => theme.colors.primary}20;
    }
  }

  ._tbody-td {
    padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.md};
    text-align: center;
    font-size: ${({theme})=> theme.fontSizes.small};
    color: ${({theme}) => theme.colors.black};
  }

  ._tbody-td_gap{
    display: flex;
    gap: ${({theme}) => theme.spacing.base};
  }
`;

const DeviceStatus = styled.span<{$device_status: boolean}>`
    display: inline-block;
    padding: 8px 8px;
    font-weight: bold;
    border-radius: 4px;
    color: ${({$device_status, theme}) => $device_status ? theme.colors.red : theme.colors.green};
`;


export const S = {
  DeviceListLayout,
  DeviceStatus,
};
