import { Injectable } from '@angular/core';
import { Widget } from '../models/widget.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private storageKey = 'dashboard-layout';

  saveLayout(widgets: Widget[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(widgets));
  }

  loadLayout(): Widget[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
}
