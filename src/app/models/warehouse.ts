export interface Warehouse {
  id: number;
  name: string;
  capacity: number;
  currentLoad: number;
  trucks: number;          // всего машин в автопарке
  availableTrucks: number; // свободные машины
}