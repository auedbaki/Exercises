import { Injectable, BadRequestException } from '@nestjs/common';

// Types
export interface Booking {
  id: string;
  locationCode: string;
  factoryName: string;
  productName: string;
  quantity: number;
  requestStartDate: Date;
  requestEndDate: Date;
}

export interface Inspector {
  id: string;
  name: string;
  regionCodes: string[];
}

export interface InspectionGroup {
  id: string;
  locationCode: string;
  locationName: string;
  scheduledDate: Date | null;
  inspectorId: string | null;
  inspectorName: string | null;
  bookings: Booking[];
}

// Constants
const MAX_INSPECTIONS_PER_DAY = 2;

@Injectable()
export class SchedulerService {
  
  /**
   * Main entry: groups bookings by location and schedules them
   */
  createPlan(bookings: Booking[], inspectors: Inspector[]): InspectionGroup[] {
    if (!bookings?.length) throw new BadRequestException('No bookings');
    if (!inspectors?.length) throw new BadRequestException('No inspectors');

    // Step 1: Group by location (already done)
    const grouped = this.groupByLocation(bookings);
    
    // Step 2: Create group objects (already done)
    const groups = this.createGroups(grouped);
    
    // Step 3: Assign inspectors and dates
    return this.scheduleGroups(groups, inspectors);
  }

  /** Groups bookings by locationCode */
  private groupByLocation(bookings: Booking[]): Map<string, Booking[]> {
    const map = new Map<string, Booking[]>();
    for (const b of bookings) {
      const arr = map.get(b.locationCode) ?? [];
      arr.push(b);
      map.set(b.locationCode, arr);
    }
    return map;
  }

  /** Creates InspectionGroup objects from grouped map */
  private createGroups(grouped: Map<string, Booking[]>): InspectionGroup[] {
    const locationNames: Record<string, string> = {
      'SH-PD': 'Shanghai Pudong',
      'GZ-BY': 'Guangzhou Baiyun', 
      'SZ-NS': 'Shenzhen Nanshan',
    };

    let id = 1;
    const groups: InspectionGroup[] = [];
    
    for (const [code, bookings] of grouped) {
      groups.push({
        id: `GRP-${String(id++).padStart(3, '0')}`,
        locationCode: code,
        locationName: locationNames[code] || code,
        scheduledDate: null,
        inspectorId: null,
        inspectorName: null,
        bookings,
      });
    }

    // Sort by urgency (earliest deadline first)
    groups.sort((a, b) => {
      const deadlineA = Math.min(...a.bookings.map(x => x.requestEndDate.getTime()));
      const deadlineB = Math.min(...b.bookings.map(x => x.requestEndDate.getTime()));
      return deadlineA - deadlineB;
    });

    return groups;
  }

  /** Assigns inspector and date to each group */
  private scheduleGroups(groups: InspectionGroup[], inspectors: Inspector[]): InspectionGroup[] {
    // Track: inspectorId -> array of dates they're booked
    const schedules = new Map<string, Date[]>();
    inspectors.forEach(i => schedules.set(i.id, []));

    for (const group of groups) {
      // Find best inspector (prefers one who covers this region)
      const inspector = this.findInspector(group.locationCode, inspectors, schedules);
      if (!inspector) continue;

      // Find available date within booking constraints
      const dateRange = this.getDateRange(group.bookings);
      const date = this.findAvailableDate(
        inspector.id,
        dateRange.start,
        dateRange.end,
        schedules,
      );

      if (date) {
        group.inspectorId = inspector.id;
        group.inspectorName = inspector.name;
        group.scheduledDate = date;
        schedules.get(inspector.id)!.push(date);
      }
    }

    return groups;
  }

  /** Finds inspector who covers region, or least loaded */
  private findInspector(
    locationCode: string,
    inspectors: Inspector[],
    schedules: Map<string, Date[]>,
  ): Inspector | null {
    // Prefer inspector who covers this region
    const regional = inspectors.filter(i => i.regionCodes.includes(locationCode));
    
    if (regional.length > 0) {
      // Return least loaded regional inspector
      return regional.sort((a, b) => 
        (schedules.get(a.id)?.length ?? 0) - (schedules.get(b.id)?.length ?? 0)
      )[0];
    }

    // Fallback: any inspector, least loaded
    return inspectors.sort((a, b) =>
      (schedules.get(a.id)?.length ?? 0) - (schedules.get(b.id)?.length ?? 0)
    )[0] ?? null;
  }

  /** Gets the overlapping date range from all bookings */
  private getDateRange(bookings: Booking[]): { start: Date; end: Date } {
    const starts = bookings.map(b => new Date(b.requestStartDate).getTime());
    const ends = bookings.map(b => new Date(b.requestEndDate).getTime());
    return {
      start: new Date(Math.max(...starts)),
      end: new Date(Math.min(...ends)),
    };
  }

  /**
   * TODO: Complete this function
   * 
   * Find an available date for the inspector within the given range.
   * 
   * Requirements:
   * 1. Date must be between startDate and endDate (inclusive)
   * 2. Skip weekends (Saturday = 6, Sunday = 0)
   * 3. Inspector can do max 2 inspections per day
   * 
   * @returns The first available date, or null if none found
   */
  findAvailableDate(
    inspectorId: string,
    startDate: Date,
    endDate: Date,
    schedules: Map<string, Date[]>,
  ): Date | null {
    let current = new Date(startDate);

    // Loop through dates from start to end
    while (this.isBeforeOrEqual(current, endDate)) {
      
      // TODO: Skip weekends
      // Hint: current.getDay() returns 0 for Sunday, 6 for Saturday
      
      // TODO: Check if inspector has capacity on this date
      // Hint: Use this.hasCapacity(inspectorId, current, schedules)
      
      // TODO: If valid, return this date
      
      // Move to next day
      current = this.addDays(current, 1);
    }

    return null;
  }

  /** Checks if inspector has capacity (< 2 inspections) on given date */
  private hasCapacity(inspectorId: string, date: Date, schedules: Map<string, Date[]>): boolean {
    const booked = schedules.get(inspectorId) ?? [];
    const sameDay = booked.filter(d => this.isSameDay(d, date));
    return sameDay.length < MAX_INSPECTIONS_PER_DAY;
  }

  // ─── Utility Functions ────────────────────────────────────────

  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  private isSameDay(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  }

  /** 
   * BUG: This uses < instead of <=
   * The end date should be included but isn't
   */
  private isBeforeOrEqual(date: Date, end: Date): boolean {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const e = new Date(end.getFullYear(), end.getMonth(), end.getDate());
    return d.getTime() < e.getTime();  // BUG: should be <=
  }
}

