import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WarehouseService } from '../services/warehouse';
import { Request } from '../models/request';
import { CreateRequestModalComponent } from '../create-request-modal/create-request-modal';

@Component({
  selector: 'app-requests-list',
  standalone: true,
  imports: [CommonModule, CreateRequestModalComponent],
  templateUrl: './requests-list.html',
  styleUrls: ['./requests-list.css']
})
export class RequestsListComponent implements OnInit {
  requests: Request[] = [];
  showModal = false;

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.warehouseService.requests$.subscribe(data => {
      this.requests = data.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    });
  }

  getTypeText(type: string): string {
    return type === 'loading' ? 'Погрузка' : 'Разгрузка';
  }

  getStatusText(status: string): string {
    const map: Record<string, string> = {
      'pending': 'Ожидает',
      'processing': 'В обработке',
      'completed': 'Выполнена'
    };
    return map[status] || status;
  }

  openModal() {
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  onRequestCreated() {
    // Модальное окно закроется само, список обновится через подписку
  }
}