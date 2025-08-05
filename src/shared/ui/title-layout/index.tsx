import type { ReactElement } from 'react';
import { S } from './styles';

type TitleLayoutProps = {
    title?: string;
    children: ReactElement;
}

function TitleLayout( props: TitleLayoutProps ){
    const {title, children} = props;

    return(
        <S.TitleLayout_container>
            { title && <h1 className='_title'>{title}</h1> }
            {children}
        </S.TitleLayout_container>
    );
}

export default TitleLayout;