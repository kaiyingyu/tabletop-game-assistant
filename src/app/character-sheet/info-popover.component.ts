import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-popover',
  templateUrl: './info-popover.component.html',
  styleUrls: ['./info-popover.component.scss'],
  standalone: false,
})
export class InfoPopoverComponent {
  @Input() title = '';
  @Input() body = '';
}
