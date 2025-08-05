import styled from "styled-components";

const CensorErrorLayout = styled.div`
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
`;


export const S = {
  CensorErrorLayout,
};
