import styled from 'styled-components';

const TitleLayout_container = styled.div`
    padding: ${({ theme }) => theme.spacing.xl};

    ._title {
        color: ${({theme})=> theme.colors.black};
        font-size: ${({theme}) => theme.fontSizes.xl};
        font-weight: bold;
        margin-bottom: ${({theme}) => theme.spacing.xl};
    }
`;

export const S = {
    TitleLayout_container,
}