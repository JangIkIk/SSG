import styled from "styled-components";

const MainLayout = styled.div`
  display: flex;
  min-width: ${({theme}) => theme.breakpoints.desktop};
  min-height: 100vh;
`;

const AsideWrapper = styled.aside`
  width: 200px;
  height: 100vh;
  position: sticky;
  top: 0;
`;

const ContentWrapper = styled.main`
  flex-grow: 1;
`;

export const S = {
    MainLayout,
    AsideWrapper,
    ContentWrapper,
}