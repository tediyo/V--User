export interface AlertModalInterface {
  showModal?: boolean;
  onPressOk?: () => void;
  backgroundColor?: string;
  borderColor?: string;
  height?: number;
  alertMessage: string;
  onPressCancel?: () => void;
  confirmationButtonText?: string;
  header?: string;
  headerTextColor?: any;
  messageTextColor?: any;
  cancelButtonText?: any;
}
