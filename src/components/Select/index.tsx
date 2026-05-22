import SelectBase, { components, type DropdownIndicatorProps } from "react-select";
import type { StylesConfig } from "react-select";
import { ArrowBox, ArrowIcon, Error, Label, Wrapper } from "./styles";
import type { SelectOption } from "../../interfaces/select.interfaces";
import { colors, radii } from "../../styles/theme";

type SelectProps = {
  id: string;
  label: string;
  options: SelectOption[];
  value: SelectOption | null;
  onChange: (option: SelectOption | null) => void;
  onBlur?: () => void;
  placeholder?: string;
  isDisabled?: boolean;
  error?: string;
};

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    minHeight: 40,
    border: `1px solid ${colors.borderInput}`,
    boxShadow: state.isFocused ? `0 0 0 1px ${colors.focus}` : "none",
    borderRadius: radii.md,
    background: colors.surface,
    paddingLeft: 0,
    fontFamily: "inherit",
    fontSize: 14
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "10px 12px"
  }),
  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0
  }),
  placeholder: (base) => ({
    ...base,
    color: colors.textMuted,
    fontSize: 14
  }),
  singleValue: (base) => ({
    ...base,
    margin: 0,
    color: colors.text,
    fontSize: 14
  }),
  indicatorsContainer: (base) => ({
    ...base,
    paddingRight: 8
  }),
  dropdownIndicator: (base) => ({
    ...base,
    padding: 0
  }),
  indicatorSeparator: () => ({
    display: "none"
  }),
  menu: (base) => ({
    ...base,
    borderRadius: radii.md,
    border: `1px solid ${colors.border}`,
    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.12)"
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 9999
  }),
  option: (base, state) => ({
    ...base,
    background: state.isSelected
      ? colors.focus
      : state.isFocused
        ? colors.lightAlt
        : colors.surface,
    color: state.isSelected ? colors.surface : colors.text,
    cursor: "pointer"
  })
};

const DropdownIndicator = (
  props: DropdownIndicatorProps<SelectOption, false>
) => {
  const isOpen = props.selectProps.menuIsOpen;
  return (
    <components.DropdownIndicator {...props}>
      <ArrowBox>
        <ArrowIcon $isOpen={isOpen} />
      </ArrowBox>
    </components.DropdownIndicator>
  );
};

export const Select = ({
  id,
  label,
  options,
  value,
  onChange,
  onBlur,
  placeholder,
  isDisabled,
  error
}: SelectProps) => {
  return (
    <Wrapper>
      <Label htmlFor={id}>{label}</Label>
      <SelectBase
        inputId={id}
        instanceId={id}
        options={options}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        isDisabled={isDisabled}
        styles={selectStyles}
        components={{ DropdownIndicator, IndicatorSeparator: null }}
        isSearchable={false}
        menuPortalTarget={typeof document !== "undefined" ? document.body : null}
        menuPosition="fixed"
      />
      {error && <Error>{error}</Error>}
    </Wrapper>
  );
};