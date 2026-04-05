export interface User {
  id?: string;
  username: string;
  name: string;
  surnames: string;
  email: string;
  password?: string;
  age: number;
  active: boolean;
  lastLogging: Date | null;
  creationDate: Date;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: string;
  validators: any[];
  maxLength?: number;
}