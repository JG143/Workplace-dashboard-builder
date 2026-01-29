import { Component,OnInit } from '@angular/core';
import { DashboardService } from '../../core/services/dashboard';
import { Widget,WidgetType } from '../../core/models/widget.model';
import { v4 as uuidv4 } from 'uuid';
import { WidgetWrapper } from '../../shared/components/widget-wrapper/widget-wrapper';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    WidgetWrapper
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit {
  widgets: Widget[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
  const saved = localStorage.getItem('dashboard');
  if (saved) {
    this.widgets = JSON.parse(saved);
  }
}

save() {
  localStorage.setItem('dashboard', JSON.stringify(this.widgets));
}

addWidget(type: WidgetType) {
  const newWidget: Widget = {
    id: crypto.randomUUID(),
    type,
    title: type.toUpperCase(),

    position: {
      x: 0,
      y: this.widgets.length * 2
    },

    size: {
      w: 3,
      h: 2
    }
  };

  this.widgets.push(newWidget);
  this.save();
}
removeWidget(id: string) {
  this.widgets = this.widgets.filter(w => w.id !== id);
  this.save();
}
exportDashboard() {
  const data = JSON.stringify(this.widgets, null, 2);
  const blob = new Blob([data], { type: 'application/json' });

  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'dashboard.json';
  a.click();
}
}
