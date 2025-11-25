import { Component } from '@angular/core'
import { UpperCasePipe } from '@angular/common'
import { MainPageComponent } from '../../../todo/pages/main-page/main-page.component'

@Component({
  selector: 'app-root',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss'],
  standalone: true,
  imports: [UpperCasePipe, MainPageComponent],
})
export class ApplicationComponent {
  title = 'todo-list'
}
