import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WarehouseService } from '../services/warehouse';
import { Truck } from '../models/truck';

@Component({
  selector: 'app-unloading-queue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './unloading-queue.html',
  styleUrls: ['./unloading-queue.css']
})
export class UnloadingQueueComponent implements OnInit {
  trucks: Truck[] = [];

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.warehouseService.unloadingQueue$.subscribe(data => {
      this.trucks = data;
    });
  }

  accept(truck: Truck) {
    this.warehouseService.acceptUnloading(truck.id);
  }

  remove(truck: Truck) {
    this.warehouseService.removeFromQueue('unloading', truck.id);
  }
}