import React, { type ButtonHTMLAttributes } from "react";
import { ButtonStyle } from "./styles";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "outline";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  children: React.ReactNode;
  extraPadding?: string;
}

/**
 * @Desc
 * 재사용 가능한 버튼 컴포넌트
 */

function Button({
  variant = "primary",
  size = "medium",
  fullWidth = false,
  children,
  onClick,
  extraPadding,
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <ButtonStyle
      extraPadding={extraPadding}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled}
      onClick={onClick}
      type={type}
      {...rest}
    >
      {children}
    </ButtonStyle>
  );
}

export default Button;
