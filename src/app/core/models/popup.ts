export type PopupActionColor = 'primary' | 'accent' | 'warn' | 'plain';

export interface PopupMetaRow {
  label: string;
  value: string;
}

export interface PopupAction {
  label: string;
  color?: PopupActionColor;
  onClick?: () => void;
  closeOnClick?: boolean;
}

export interface PopupOptions {
  title: string;
  message?: string;
  eyebrow?: string;
  statusLabel?: string;
  statusInactive?: boolean;
  rows?: PopupMetaRow[];
  actions?: PopupAction[];
  dismissLabel?: string | null;
  actionLabel?: string;
}