import { Component, signal, computed, model } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { ExampleDialogComponent } from './example-dialog.component';

interface NavSection {
  label: string;
  icon: string;
  id: string;
}

interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DatePipe,
    TitleCasePipe,
    FormsModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSlideToggleModule,
    MatSliderModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatBadgeModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatDialogModule,
    MatTabsModule,
    MatExpansionModule,
    MatMenuModule,
    MatDividerModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatAutocompleteModule,
    MatButtonToggleModule,
    MatStepperModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  darkMode = signal(false);
  sidenavOpened = signal(true);

  // Form signals
  favoriteColor = signal('');
  sliderValue = signal(40);
  checkboxValue = signal(true);
  radioValue = signal('option1');
  toggleValue = signal(false);
  selectedDate = model<Date | null>(null);

  // Autocomplete
  searchQuery = signal('');
  allFruits = signal(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Honeydew']);
  filteredFruits = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.allFruits();
    return this.allFruits().filter(f => f.toLowerCase().includes(query));
  });

  // Chips
  selectedChips = signal<string[]>(['Angular', 'Material']);
  availableChips = signal(['Angular', 'Material', 'TypeScript', 'Signals', 'RxJS']);

  // Stepper
  stepperOrientation = signal<'horizontal' | 'vertical'>('horizontal');

  // Table
  displayedColumns = ['position', 'name', 'weight', 'symbol'];
  tableData: PeriodicElement[] = [
    { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
    { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
    { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
    { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
    { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  ];

  // Progress
  progressValue = signal(65);
  bufferValue = signal(80);

  // Navigation
  sections: NavSection[] = [
    { label: 'Buttons', icon: 'smart_button', id: 'buttons' },
    { label: 'Form Controls', icon: 'edit_note', id: 'forms' },
    { label: 'Cards', icon: 'dashboard', id: 'cards' },
    { label: 'Chips & Badges', icon: 'label', id: 'chips' },
    { label: 'Progress', icon: 'hourglass_empty', id: 'progress' },
    { label: 'Tabs', icon: 'tab', id: 'tabs' },
    { label: 'Expansion', icon: 'expand_more', id: 'expansion' },
    { label: 'Table', icon: 'table_chart', id: 'table' },
    { label: 'Stepper', icon: 'linear_scale', id: 'stepper' },
    { label: 'Dialog & Snackbar', icon: 'chat_bubble', id: 'dialogs' },
    { label: 'Menu', icon: 'menu_open', id: 'menus' },
  ];

  activeSection = signal('buttons');

  constructor(
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) {}

  toggleDarkMode() {
    this.darkMode.update(v => !v);
    document.documentElement.classList.toggle('dark-theme', this.darkMode());
  }

  scrollTo(sectionId: string) {
    this.activeSection.set(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  openSnackBar() {
    this.snackBar.open('This is a Material 3 snackbar!', 'Dismiss', {
      duration: 3000,
    });
  }

  openDialog() {
    this.dialog.open(ExampleDialogComponent, {
      width: '400px',
    });
  }

  removeChip(chip: string) {
    this.selectedChips.update(chips => chips.filter(c => c !== chip));
  }
}
