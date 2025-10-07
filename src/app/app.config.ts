import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { EventCardComponent } from './Event/Event-card/event-card.components';
import { EventList } from './Event/event-list/event-list';
import { NavBarComponent } from './nav-bar/nav-bar.component';

export const appConfig: ApplicationConfig = {
  providers: [
    EventCardComponent,
    EventList,
    NavBarComponent,
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes)
  ]
};
