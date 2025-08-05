import styled from "styled-components";

const CensorThresholdLayout = styled.div`
  font-size: ${({theme}) => theme.fontSizes.medium};

  ._form {
    display: flex;
    flex-direction: column;
    gap: ${({theme}) => theme.spacing.md}
  }

  ._label {
    display: block;
    margin-bottom: ${({theme}) => theme.spacing.sm};
    color: #495057;
    font-weight: 500;
  }

  ._input {
    width: 100%;
    padding: ${({theme}) => theme.spacing.base};
    border: 1px solid #ced4da;
    border-radius: ${({theme}) => theme.spacing.sm};
    box-sizing: border-box;

    &:focus {
      border-color: ${({theme})=> theme.colors.primary};
      box-shadow: ${({theme}) => theme.shadow.focus};
      outline: none;
    }
  }

  ._buttonWrapper {
    display: flex;
    gap: ${({theme}) => theme.spacing.base};
  }

  ._buttonWrapper_right {
    justify-content: flex-end;
  }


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
  CensorThresholdLayout,
};
