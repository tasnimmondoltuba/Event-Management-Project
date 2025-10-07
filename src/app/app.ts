import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventCardComponent } from "./Event/Event-card/event-card.components";
import { EventList } from "./Event/event-list/event-list";
import { NavBarComponent } from "./nav-bar/nav-bar.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EventCardComponent, EventList, NavBarComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Event-Management-Project');
}
