import { Routes } from '@angular/router';
import { WarehouseInfoComponent } from './warehouse-info/warehouse-info';
import { LoadingQueueComponent } from './loading-queue/loading-queue';
import { UnloadingQueueComponent } from './unloading-queue/unloading-queue';
import { RequestsListComponent } from './requests-list/requests-list';

export const routes: Routes = [
  { path: '', redirectTo: '/warehouse', pathMatch: 'full' },
  { path: 'warehouse', component: WarehouseInfoComponent },
  { path: 'loading', component: LoadingQueueComponent },
  { path: 'unloading', component: UnloadingQueueComponent },
  { path: 'requests', component: RequestsListComponent },
];