import { Component } from '@angular/core'
import { MainPageComponent } from '../../../todo/pages/main-page/main-page.component'

@Component({
  selector: 'app-root',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss'],
  standalone: true,
  imports: [MainPageComponent],
})
export class ApplicationComponent {
  title = 'todo-list'
}
