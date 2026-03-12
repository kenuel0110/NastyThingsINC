import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WarehouseService } from '../services/warehouse';
import { Warehouse } from '../models/warehouse';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit {
  warehouse: Warehouse | null = null;

  constructor(private warehouseService: WarehouseService) {}

  ngOnInit() {
    this.warehouseService.warehouse$.subscribe(data => this.warehouse = data);
  }
}