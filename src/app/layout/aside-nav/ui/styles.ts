import styled from "styled-components";

const AsideContainer = styled.div`
  height: 100%;
  
  background-color: ${({ theme }) => theme.colors.light_1};
  padding: 28px;
  box-shadow: ${({ theme }) => theme.shadow.sm};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;

  ._nav-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 40px;

    ._title {
      text-align: left;
      color: ${({theme}) => theme.colors.gray};
    }

    & > a:hover {
      color: ${({theme}) => theme.colors.primary};
    }
  }

  .button-list{
    justify-self: flex-end;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
`;

const DetectSetting = styled.div`
  position: fixed;
  inset: 0;
  background-color: ${({theme})=> theme.colors.black}50;

  display: flex;
  justify-content: center;
  align-items: center;

  ._detect-form{
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 300px;
    padding: 12px;
    background-color: ${({theme})=> theme.colors.light_2};
    border-radius: 8px;

    & > h1 {
      text-align: center;
    }

    & > input {
      padding: 8px;
      border-radius: 8px;
      border: none;
      outline: none;
    }
  }

  ._button-wrap{
    display: flex;
    justify-content: center;
    gap: 12px;
  }
`;

export const S = {
  AsideContainer,
  DetectSetting,
};
