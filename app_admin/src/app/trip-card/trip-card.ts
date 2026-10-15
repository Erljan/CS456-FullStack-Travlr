import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  imports: [RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})
export class TripCard {
  @Input() trip: any;

  constructor(private tripData: TripData) {}

  deleteTrip(): void {
    const confirmed = confirm(`Are you sure you want to delete ${this.trip.name}?`);

    if (confirmed) {
      this.tripData.deleteTrip(this.trip.code).subscribe({
        next: () => {
          alert('Trip deleted successfully!');
          window.location.reload();
        },
        error: (error: any) => {
          console.error('Error deleting trip:', error);
          alert('Failed to delete trip.');
        },
      });
    }
  }
}
