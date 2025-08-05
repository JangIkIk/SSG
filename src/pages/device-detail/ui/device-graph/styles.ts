import styled from "styled-components";

const DeviceGraphLayout = styled.div`
    ._date-wrap{
        display: flex;
        gap: 12px;
        & > input{
            font-size: ${({ theme }) => theme.fontSizes.medium};
        }
    }
`;

export const S = {
    DeviceGraphLayout,
}
