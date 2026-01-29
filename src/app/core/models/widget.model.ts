export type WidgetType = 'todo' | 'weather' | 'chart' | 'notes';

export interface Widget {
  id: string;
  type: WidgetType;
  title: string;

  position: {
    x: number;
    y: number;
  };

  size: {
    w: number;
    h: number;
  };
}
