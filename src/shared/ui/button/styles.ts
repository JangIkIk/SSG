import styled, { css, type DefaultTheme } from "styled-components";
import { type ButtonProps } from ".";

interface StyledButtonProps
  extends Pick<
    ButtonProps,
    "variant" | "size" | "fullWidth" | "disabled" | "extraPadding"
  > {
  theme: DefaultTheme;
}

// variant에 따른 스타일
const variantStyles = css<StyledButtonProps>`
  ${({ theme, variant, disabled }) => {
    const { colors } = theme;
    switch (variant) {
      case "primary":
        return css`
          background-color: ${disabled ? colors.gray : colors.primary};
          color: ${colors.white};
          &:hover:not(:disabled) {
            background-color: #0056b3;
          }
        `;
      case "secondary":
        return css`
          background-color: ${disabled ? colors.gray : colors.secondary};
          color: ${colors.white};
          &:hover:not(:disabled) {
            background-color: #4a8ce0;
          }
        `;
      case "danger":
        return css`
          background-color: ${disabled ? colors.gray : colors.red};
          color: ${colors.white};
          &:hover:not(:disabled) {
            background-color: #bb2d3b;
          }
        `;
      case "outline":
        return css`
          background-color: ${disabled ? "transparent" : "transparent"};
          color: ${disabled ? colors.gray : colors.primary};
          border: 1px solid ${disabled ? colors.gray : colors.primary};
          &:hover:not(:disabled) {
            background-color: ${colors.primary}1A;
          }
        `;
      default:
        return css`
          background-color: ${disabled ? colors.gray : colors.primary};
          color: ${colors.white};
          &:hover:not(:disabled) {
            background-color: #0056b3;
          }
        `;
    }
  }}
`;


// size에 따른 스타일
const sizeStyles = css<StyledButtonProps>`
  ${({ theme, size }) => {
    const { fontSizes, spacing } = theme;
    switch (size) {
      case "small":
        return css`
          padding: ${spacing.xs} ${spacing.sm};
          font-size: ${fontSizes.small};
        `;
      case "large":
        return css`
          padding: ${spacing.md} ${spacing.xl};
          font-size: ${fontSizes.large};
        `;
      case "medium":
      default:
        return css`
          padding: ${spacing.sm} ${spacing.lg};
          font-size: ${fontSizes.medium};
        `;
    }
  }}
`;

//StyledButton 컴포넌트
export const ButtonStyle = styled.button.withConfig({
  shouldForwardProp: (prop) => !["extraPadding", "fullWidth"].includes(prop),
})<StyledButtonProps>`
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease, border-color 0.3s ease,
    color 0.3s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  gap: ${({ theme }) => theme.spacing.xs};

  ${variantStyles}
  ${sizeStyles}

  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}

    ${({ extraPadding }) =>
    extraPadding &&
    css`
      padding: ${extraPadding};
    `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    background-color: ${({ theme }) => theme.colors.gray};
    color: ${({ theme }) => theme.colors.white};
  }
`;
