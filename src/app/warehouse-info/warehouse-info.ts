import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WarehouseService } from '../services/warehouse';
import { Warehouse } from '../models/warehouse';

@Component({
  selector: 'app-warehouse-info',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './warehouse-info.html',
  styleUrls: ['./warehouse-info.css']
})
export class WarehouseInfoComponent implements OnInit {
  warehouse: Warehouse | null = null;
  isEditing = false;
  tempCapacity = 0;
  tempTrucks = 0;

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.warehouseService.warehouse$.subscribe(data => {
      this.warehouse = data;
      this.tempCapacity = data.capacity;
      this.tempTrucks = data.trucks;
    });
  }

  getLoadPercentage(): number {
    if (!this.warehouse) return 0;
    return (this.warehouse.currentLoad / this.warehouse.capacity) * 100;
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveSettings() {
    if (this.warehouse) {
      this.warehouseService.updateWarehouseSettings(this.tempCapacity, this.tempTrucks);
      this.isEditing = false;
    }
  }
}