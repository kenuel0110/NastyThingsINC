import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WarehouseService } from '../services/warehouse';
import { Truck } from '../models/truck';

@Component({
  selector: 'app-loading-queue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-queue.html',
  styleUrls: ['./loading-queue.css']
})
export class LoadingQueueComponent implements OnInit {
  trucks: Truck[] = [];

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.warehouseService.loadingQueue$.subscribe(data => {
      this.trucks = data;
    });
  }

  accept(truck: Truck) {
    this.warehouseService.acceptLoading(truck.id);
  }

  remove(truck: Truck) {
    this.warehouseService.removeFromQueue('loading', truck.id);
  }
}