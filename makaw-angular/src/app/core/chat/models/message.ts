export interface Message {
  chatId: string;
  timestamp: number;
  text: string;
  sender: string;
  receiver: boolean;
}
