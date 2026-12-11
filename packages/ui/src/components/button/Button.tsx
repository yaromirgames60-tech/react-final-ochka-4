import React from "react";

import "./button.css";

export interface ButtonProps {
  /** Тип кнопки */
  kind: "primary" | "outlined" | "danger";
  /** Иконка кнопки*/
  icon?: React.ReactElement;
  /** Размер кнопки*/
  size?: "default" | "large";
  /** Текст кнопки */
  label: string;
  /** Обработчик кликов */
  onClick?: () => void;
  /** CSS-стили */
  style?: React.CSSProperties;
  /** Тип (обычная или для отправки форм) */
  type?: "button" | "submit";
  /** Состояние */
  disabled?: boolean;
}

/** Основной UI-компонент для пользовательских взаимодействий */
export const Button = ({
  kind,
  icon,
  type = "button",
  size = "default",
  label,
  disabled = false,
  onClick,
  style = {},
}: ButtonProps) => {
  const mode =
    kind === "primary"
      ? "storybook-button--primary"
      : kind === "outlined"
        ? "storybook-button--outlined"
        : "storybook-button--danger";

  return (
    <button
      className={["storybook-button", `storybook-button--${size}`, mode].join(" ")}
      style={style}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};
