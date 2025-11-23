export type IFormSubmit = {
  currentEvent: any;
  onDone?: VoidFunction;
  onClose: VoidFunction;
  onError?: (msg: string) => void;
  formUrl: string ;
};
