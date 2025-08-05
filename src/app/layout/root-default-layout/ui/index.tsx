// package
import { type ReactElement } from 'react';
import { useLocation, Outlet  } from "react-router-dom";
// slice
import AsideNav from "../../aside-nav/ui";
import { S } from './styles';

/**
 * @Desc 전역 기본 레이아웃
*/
const RootDefaultLayout = ():ReactElement => {
    const location = useLocation();
    const showAside = location.pathname !== '/login';

    return (
        <S.MainLayout>
          <S.AsideWrapper>
            {showAside && <AsideNav />}
          </S.AsideWrapper>
            <S.ContentWrapper>
                <Outlet />
            </S.ContentWrapper>
        </S.MainLayout>
    );
};

export default RootDefaultLayout;