import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityLabel',
})
export class PriorityLabelPipe implements PipeTransform {

  transform(priority: 'low' | 'medium' | 'high'): string {
    switch (priority) {
      case 'low':
        return 'Low Priority';

      case 'medium':
        return 'Medium Priority';

      case 'high':
        return 'High Priority';

      default:
        return 'Unknown Priority';
    }
  }
}