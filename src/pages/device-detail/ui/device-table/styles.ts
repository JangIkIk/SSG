import styled from "styled-components";

const DeviceTableContainer = styled.div`
  ._table {
    width: 100%;
  }

  ._thead {
    background-color: ${({ theme }) => theme.colors.gray}30;
    font-weight: bold;
  }

  ._thead-th {
    font-size: ${({theme}) => theme.fontSizes.medium};
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.md};
    color: ${({ theme }) => theme.colors.black};
  }

  ._tbody-tr {
    &:nth-child(even) {
      background-color: ${({ theme }) => theme.colors.gray}10;
    }
  }

  ._tbody-td {
    padding: ${({ theme }) => theme.spacing.base} ${({ theme }) => theme.spacing.md};
    text-align: center;
    font-size: ${({ theme }) => theme.fontSizes.small};
    color: ${({ theme }) => theme.colors.black};
  }

  ._pagination {
    margin-top: 12px;
    display: flex;
    justify-content: center;
    gap: 12px;
  }
`;

export const S = {
    DeviceTableContainer,
} 