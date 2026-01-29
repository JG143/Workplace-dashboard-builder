import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragEnd } from '@angular/cdk/drag-drop';
import { TodoWidget } from '../../../widgets/todo/todo-widget/todo-widget';
import { WeatherWidget } from '../../../widgets/weather/weather-widget/weather-widget';
import { ChartWidget } from '../../../widgets/chart/chart-widget/chart-widget';
import { NotesWidget } from '../../../widgets/notes/notes-widget/notes-widget';
import { Widget } from '../../../core/models/widget.model';

@Component({
  selector: 'app-widget-wrapper',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DragDropModule,
    TodoWidget,
    WeatherWidget,
    ChartWidget,
    NotesWidget
  ],
  templateUrl: './widget-wrapper.html',
  styleUrls: ['./widget-wrapper.css']
})
export class WidgetWrapper {

@Input() widget!: Widget;

  @Output() remove = new EventEmitter<string>();
  @Output() update = new EventEmitter<void>();

removeWidget() {
    this.remove.emit(this.widget.id);
  }

  onDragEnd(event: CdkDragEnd) {
    const el = event.source.element.nativeElement;
    const colWidth = 120;
    const rowHeight = 120;

    const x = Math.round(el.offsetLeft / colWidth) + 1;
    const y = Math.round(el.offsetTop / rowHeight) + 1;

    this.widget.position = { x, y };
    this.update.emit();
  }

  startResize(event: MouseEvent) {
    event.preventDefault();

    const startX = event.clientX;
    const startY = event.clientY;
    const startW = this.widget.size.w;
    const startH = this.widget.size.h;

    const onMove = (e: MouseEvent) => {
      this.widget.size.w = Math.max(1, startW + Math.round((e.clientX - startX) / 120));
      this.widget.size.h = Math.max(1, startH + Math.round((e.clientY - startY) / 120));
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      this.update.emit();
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }
}

