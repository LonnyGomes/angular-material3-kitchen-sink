import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-example-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Material 3 Dialog</h2>
    <mat-dialog-content>
      <p>This dialog uses Material 3 styling with rounded corners and updated typography.</p>
      <p>Dialogs in M3 have a more prominent surface color and refined elevation.</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button mat-dialog-close>Confirm</button>
    </mat-dialog-actions>
  `,
})
export class ExampleDialogComponent {}
