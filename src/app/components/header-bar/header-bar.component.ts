import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header-bar',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './header-bar.component.html',
  styleUrls: ['./header-bar.component.scss'],
})
export class HeaderBarComponent {
  /** Displayed name (e.g., "Akintunde") */
  @Input() name = 'User';

  /** Optional avatar URL. If not set, shows initials badge */
  @Input() avatarSrc?: string;

  /** Initials fallback if no avatar */
  @Input() initials = 'AU';

  /** Notification count (0 hides the badge) */
  @Input() notificationCount = 0;

  /** Optional small subtitle (e.g., "Good evening") */
  @Input() subtitle?: string;

  /** Emits when avatar is tapped */
  @Output() avatarClick = new EventEmitter<void>();

  /** Emits when name block is tapped */
  @Output() nameClick = new EventEmitter<void>();

  /** Emits when notification is tapped */
  @Output() notifClick = new EventEmitter<void>();
}
