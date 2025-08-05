import styled from "styled-components";

const DeviceCreateLayout = styled.div`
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
`;


export const S = {
  DeviceCreateLayout,
};
