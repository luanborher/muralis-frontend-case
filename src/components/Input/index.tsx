import type { InputHTMLAttributes } from "react";
import { Error, InputControl, Label, Wrapper } from "./styles";

type InputProps = {
  id: string;
  label: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export const Input = ({ id, label, error, ...props }: InputProps) => {
  return (
    <Wrapper>
      <Label htmlFor={id}>{label}</Label>
      <InputControl id={id} {...props} />
      {error && <Error>{error}</Error>}
    </Wrapper>
  );
};