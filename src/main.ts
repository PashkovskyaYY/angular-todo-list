import { bootstrapApplication } from '@angular/platform-browser'
import { ApplicationComponent } from './modules/ui-kit/components/app/application.component'

bootstrapApplication(ApplicationComponent).catch(err => console.error(err))
