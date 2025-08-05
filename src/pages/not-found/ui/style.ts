import styled from "styled-components";

const NotFoundLayout = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  ._title{
    font-size: ${({theme}) => theme.fontSizes.xl};
  }

  ._content{
    font-size: ${({theme}) => theme.fontSizes.small};
    margin-top: 8px;
  }

  ._img{
    width: 560px;
  }
`;

export const S = {
    NotFoundLayout
}
