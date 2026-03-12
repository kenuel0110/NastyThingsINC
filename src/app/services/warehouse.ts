import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Warehouse } from '../models/warehouse';
import { Truck } from '../models/truck';
import { Request } from '../models/request';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private warehouse: Warehouse = {
    id: 1,
    name: 'Основной склад',
    capacity: 1000,
    currentLoad: 300,
    trucks: 3,
    availableTrucks: 3
  };

  private loadingQueue: Truck[] = [];
  private unloadingQueue: Truck[] = [];
  private requests: Request[] = [];

  private warehouseSubject = new BehaviorSubject<Warehouse>(this.warehouse);
  private loadingQueueSubject = new BehaviorSubject<Truck[]>(this.loadingQueue);
  private unloadingQueueSubject = new BehaviorSubject<Truck[]>(this.unloadingQueue);
  private requestsSubject = new BehaviorSubject<Request[]>(this.requests);

  warehouse$ = this.warehouseSubject.asObservable();
  loadingQueue$ = this.loadingQueueSubject.asObservable();
  unloadingQueue$ = this.unloadingQueueSubject.asObservable();
  requests$ = this.requestsSubject.asObservable();

  constructor() {}

  // Создание заявки и добавление машины в очередь
  createRequest(type: 'loading' | 'unloading', quantity: number): boolean {
    if (this.warehouse.availableTrucks <= 0) {
      alert('Нет свободных машин');
      return false;
    }

    if (type === 'loading' && this.warehouse.currentLoad + quantity > this.warehouse.capacity) {
      alert('Недостаточно места на складе');
      return false;
    }

    if (type === 'unloading' && this.warehouse.currentLoad - quantity < 0) {
      alert('Недостаточно груза на складе');
      return false;
    }

    // Создаём машину
    const truck: Truck = {
      id: Date.now(),
      type,
      quantity
    };

    // Добавляем в соответствующую очередь
    if (type === 'loading') {
      this.loadingQueue.push(truck);
      this.loadingQueueSubject.next([...this.loadingQueue]);
    } else {
      this.unloadingQueue.push(truck);
      this.unloadingQueueSubject.next([...this.unloadingQueue]);
    }

    // Уменьшаем количество доступных машин
    this.warehouse.availableTrucks--;
    this.warehouseSubject.next({...this.warehouse});

    // Сохраняем заявку в истории
    const request: Request = {
      id: Date.now(),
      type,
      quantity,
      status: 'pending',
      createdAt: new Date()
    };
    this.requests.push(request);
    this.requestsSubject.next([...this.requests]);

    alert('Заявка создана, машина добавлена в очередь');
    return true;
  }

  // Принять груз на склад (для погрузки)
  acceptLoading(truckId: number): void {
    const index = this.loadingQueue.findIndex(t => t.id === truckId);
    if (index === -1) return;

    const truck = this.loadingQueue[index];
    // Проверяем, не превысит ли лимит (доп. проверка)
    if (this.warehouse.currentLoad + truck.quantity > this.warehouse.capacity) {
      alert('Недостаточно места на складе');
      return;
    }

    // Увеличиваем загруженность
    this.warehouse.currentLoad += truck.quantity;
    // Удаляем машину из очереди
    this.loadingQueue.splice(index, 1);
    // Освобождаем машину
    this.warehouse.availableTrucks++;

    // Обновляем подписчиков
    this.warehouseSubject.next({...this.warehouse});
    this.loadingQueueSubject.next([...this.loadingQueue]);

    // Обновляем статус заявки (можно найти по id, но для простоты пропустим)
    // В реальности можно связать заявку и машину, но пока не требуется
  }

  // Разгрузить со склада (для разгрузки)
  acceptUnloading(truckId: number): void {
    const index = this.unloadingQueue.findIndex(t => t.id === truckId);
    if (index === -1) return;

    const truck = this.unloadingQueue[index];
    // Проверяем, достаточно ли груза
    if (this.warehouse.currentLoad - truck.quantity < 0) {
      alert('Недостаточно груза на складе');
      return;
    }

    // Уменьшаем загруженность
    this.warehouse.currentLoad -= truck.quantity;
    // Удаляем машину из очереди
    this.unloadingQueue.splice(index, 1);
    // Освобождаем машину
    this.warehouse.availableTrucks++;

    // Обновляем подписчиков
    this.warehouseSubject.next({...this.warehouse});
    this.unloadingQueueSubject.next([...this.unloadingQueue]);
  }

  // Удалить машину из очереди (отмена)
  removeFromQueue(type: 'loading' | 'unloading', truckId: number): void {
    if (type === 'loading') {
      const index = this.loadingQueue.findIndex(t => t.id === truckId);
      if (index !== -1) {
        this.loadingQueue.splice(index, 1);
        this.loadingQueueSubject.next([...this.loadingQueue]);
        this.warehouse.availableTrucks++;
        this.warehouseSubject.next({...this.warehouse});
      }
    } else {
      const index = this.unloadingQueue.findIndex(t => t.id === truckId);
      if (index !== -1) {
        this.unloadingQueue.splice(index, 1);
        this.unloadingQueueSubject.next([...this.unloadingQueue]);
        this.warehouse.availableTrucks++;
        this.warehouseSubject.next({...this.warehouse});
      }
    }
  }

  updateWarehouseSettings(capacity: number, trucks: number): void {
    this.warehouse.capacity = capacity;
    this.warehouse.trucks = trucks;
    this.warehouse.availableTrucks = trucks - (this.loadingQueue.length + this.unloadingQueue.length);
    this.warehouseSubject.next({...this.warehouse});
  }
}