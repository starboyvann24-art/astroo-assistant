export type FormFieldInput = {
  key: string;
  label: string;
  type: 'TEXT' | 'TEXTAREA' | 'NUMBER' | 'SELECT' | 'BOOLEAN' | 'ATTACHMENT';
  required?: boolean;
};

export function createDynamicFormDefinition(fields: FormFieldInput[]) {
  return {
    id: `form_${fields.map((field) => field.key).join('_')}`,
    fields,
  };
}