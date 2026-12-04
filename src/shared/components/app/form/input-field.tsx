'use client';

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldTitle,
} from '@/shared/components/ui/field';

import { Input } from '@/shared/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/shared/components/ui/radio-group';

import { CurrencyInput } from '@/shared/components/app/form/currency-input';
import ImageInput from '@/shared/components/app/form/image-input';
import { PhoneInput } from '@/shared/components/app/form/phone-input';
import { RichTextInput } from '@/shared/components/app/form/rich-text-input';
import SecretInput from '@/shared/components/app/form/secret-input';
import { TagsInput } from '@/shared/components/app/form/tags-input';
import { Textarea } from '@/shared/components/ui/textarea';
import { Checkbox } from '@/shared/components/ui/checkbox';

import { AlertCircleIcon, InfoIcon } from 'lucide-react';
import GenderIcon from '@/shared/components/app/icon/gender';

import type { ComponentProps } from 'react';

import type {
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
} from 'react-hook-form';
import { cn } from '@/shared/lib/utils';

// --------------------------------------------------
// Input types
// --------------------------------------------------

type NativeInputType = HTMLInputElement['type'];

type InputFieldType =
  | NativeInputType
  | 'gender'
  | 'currency'
  | 'tags'
  | 'richtext'
  | 'textarea'
  | 'checkbox'
  | 'image';

// --------------------------------------------------
// Component map
// --------------------------------------------------

type InputComponentMap = {
  tel: typeof PhoneInput;
  gender: typeof RadioGroup;
  currency: typeof CurrencyInput;
  tags: typeof TagsInput;
  richtext: typeof RichTextInput;
  textarea: typeof Textarea;
  checkbox: typeof Checkbox;
  image: typeof ImageInput;
};

type FormControlledKeys =
  | 'name'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onBlur'
  | 'ref'
  | 'onValueChange';

type InputComponentPropsMap = {
  [K in keyof InputComponentMap]: Omit<
    ComponentProps<InputComponentMap[K]>,
    FormControlledKeys
  >;
};

// --------------------------------------------------
// Render prop
// --------------------------------------------------

type Render<T extends FieldValues, N extends FieldPath<T>> = (props: {
  field: ControllerRenderProps<T, N>;
  fieldState: ControllerFieldState;
  type: InputFieldType;
  secret?: boolean;
}) => React.ReactNode;

// --------------------------------------------------
// InputField props
// --------------------------------------------------

type InputFieldBaseProps<T extends FieldValues, N extends FieldPath<T>> = {
  field: ControllerRenderProps<T, N>;
  fieldState: ControllerFieldState;
  label: string;
  description?: string | React.ReactNode;
  required?: boolean;
  secret?: boolean;
  render?: Render<T, N>;
};

type CustomInputProps = {
  [K in keyof InputComponentMap]: {
    type: K;
    componentProps?: InputComponentPropsMap[K];
  };
}[keyof InputComponentMap];

export type InputFieldProps<
  T extends FieldValues,
  N extends FieldPath<T>,
> = InputFieldBaseProps<T, N> &
  (
    | CustomInputProps
    | {
        type: 'text';
        componentProps?: never;
      }
    | {
        type?: Exclude<NativeInputType, 'text' | 'tel'>;
        componentProps?: never;
      }
  );

// --------------------------------------------------
// InputField
// --------------------------------------------------

export default function InputField<
  T extends FieldValues,
  N extends FieldPath<T>,
>(props: InputFieldProps<T, N>) {
  const {
    field,
    fieldState,
    label,
    description,
    required = false,
    render,
  } = props;

  const type = props.type ?? 'text';

  const isCheckbox = type === 'checkbox';

  return (
    <Field
      data-invalid={fieldState.invalid}
      orientation={isCheckbox ? 'horizontal' : 'vertical'}
      className={cn(isCheckbox && 'inline-flex w-auto')}
    >
      <FieldLabel
        htmlFor={field.name}
        className={cn(isCheckbox && 'cursor-pointer order-2')}
      >
        {label}
        {required && <span className="text-destructive"> *</span>}
      </FieldLabel>

      {render ? (
        render({
          field,
          fieldState,
          type,
          secret: props.secret,
        })
      ) : (
        <InputComponent {...props} />
      )}

      {fieldState.invalid && (
        <div className="flex items-center gap-2">
          <AlertCircleIcon className="text-destructive" size={14} />
          <FieldError errors={[fieldState.error]} />
        </div>
      )}

      {description && (
        <div className="flex items-center gap-2">
          <InfoIcon className="text-muted-foreground shrink-0" size={14} />
          <FieldDescription>{description}</FieldDescription>
        </div>
      )}
    </Field>
  );
}

// --------------------------------------------------
// InputComponent
// --------------------------------------------------

function InputComponent<T extends FieldValues, N extends FieldPath<T>>(
  props: InputFieldProps<T, N>,
) {
  const { field, fieldState } = props;
  const invalid = fieldState.invalid;

  switch (props.type) {
    case 'tel':
      return (
        <PhoneInput
          {...props.componentProps}
          {...field}
          defaultCountry={props.componentProps?.defaultCountry ?? 'ID'}
          aria-invalid={invalid}
        />
      );

    case 'gender':
      return (
        <RadioGroup
          {...props.componentProps}
          value={field.value}
          onValueChange={field.onChange}
          className="flex items-center gap-3 max-sm:flex-col"
          data-invalid={invalid}
        >
          <FieldLabel htmlFor="male" className="cursor-pointer">
            <Field orientation="horizontal" data-invalid={invalid}>
              <FieldTitle>
                <GenderIcon gender="male" className="text-sky-800" />
                Laki-laki
              </FieldTitle>

              <RadioGroupItem value="male" id="male" aria-invalid={invalid} />
            </Field>
          </FieldLabel>

          <FieldLabel htmlFor="female" className="cursor-pointer">
            <Field orientation="horizontal" data-invalid={invalid}>
              <FieldTitle>
                <GenderIcon gender="female" className="text-pink-800" />
                Perempuan
              </FieldTitle>

              <RadioGroupItem
                value="female"
                id="female"
                aria-invalid={invalid}
              />
            </Field>
          </FieldLabel>
        </RadioGroup>
      );

    case 'currency':
      return (
        <CurrencyInput
          {...props.componentProps}
          {...field}
          currency={props.componentProps?.currency ?? 'IDR'}
          locale={props.componentProps?.locale ?? 'id-ID'}
          fractionDigits={props.componentProps?.fractionDigits ?? 2}
          aria-invalid={invalid}
        />
      );

    case 'tags':
      return <TagsInput {...field} aria-invalid={invalid} />;

    case 'richtext':
      return <RichTextInput {...field} aria-invalid={invalid} />;

    case 'image':
      return (
        <ImageInput
          {...props.componentProps}
          value={field.value}
          onChange={field.onChange}
          aria-invalid={invalid}
        />
      );

    case 'textarea':
      return <Textarea {...field} aria-invalid={invalid} />;

    case 'checkbox':
      return (
        <Checkbox
          {...props.componentProps}
          checked={field.value}
          onCheckedChange={field.onChange}
          aria-invalid={invalid}
          className={cn(props.componentProps?.className, 'cursor-pointer')}
        />
      );

    default:
      return props.secret ? (
        <SecretInput {...field} aria-invalid={invalid} />
      ) : (
        <Input {...field} type="text" aria-invalid={invalid} />
      );
  }
}
