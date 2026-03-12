import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WarehouseService } from '../services/warehouse';

@Component({
  selector: 'app-create-request-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-request-modal.html',
  styleUrls: ['./create-request-modal.css']
})
export class CreateRequestModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() requestCreated = new EventEmitter<void>();

  type: 'loading' | 'unloading' = 'loading';
  quantity = 100;

  constructor(private warehouseService: WarehouseService) {}

  create() {
    const success = this.warehouseService.createRequest(this.type, this.quantity);
    if (success) {
      this.requestCreated.emit();
      this.close.emit();
    }
  }

  cancel() {
    this.close.emit();
  }
}