/** Public result contract retained independently of operation-specific generated models. */
export interface Result {
  resultCode: string;
  resultMessage?: string;
  resultStatus?: 'S' | 'F' | 'U';
}
