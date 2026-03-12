export interface Request {
  id: number;
  type: 'loading' | 'unloading';
  quantity: number;
  status: 'pending' | 'completed'; // можно упростить до completed, но для истории оставим
  createdAt: Date;
}