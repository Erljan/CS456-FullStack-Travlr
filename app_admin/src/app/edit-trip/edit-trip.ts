import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css',
})
export class EditTrip implements OnInit {
  trip: Trip | null = null;

  constructor(
    private tripData: TripData,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const tripCode = this.route.snapshot.paramMap.get('tripCode');

    if (tripCode) {
      this.tripData.getTrip(tripCode).subscribe({
        next: (trip: Trip) => {
          this.trip = trip;
          this.cdr.detectChanges();
          console.log('Trip loaded:', trip);
        },
        error: (error: any) => {
          console.error('Error loading trip:', error);
        },
      });
    }
  }

  updateTrip(): void {
    if (this.trip) {
      this.tripData.updateTrip(this.trip).subscribe({
        next: () => {
          alert('Trip updated successfully!');
          this.router.navigate(['/']);
        },
        error: (error: any) => {
          console.error('Error updating trip:', error);
          alert('Failed to update trip.');
        },
      });
    }
  }
}
