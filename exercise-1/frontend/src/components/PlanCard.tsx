import type { InspectionGroup } from '../types';

interface PlanCardProps {
  group: InspectionGroup;
}

/**
 * Displays a single inspection group
 * 
 * TODO: 
 * 1. Complete the booking list to show product name and quantity
 * 2. Fix the visual bug: unscheduled groups should have warning styling
 */
export function PlanCard({ group }: PlanCardProps) {
  const isScheduled = group.inspectorId !== null;

  const formatDate = (date: string | null) => {
    if (!date) return 'Not scheduled';
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short', 
      day: 'numeric',
    });
  };

  // BUG: The condition is inverted - shows 'unscheduled' class when IS scheduled
  // Should be: isScheduled ? '' : 'unscheduled'
  const cardClass = `plan-card ${isScheduled ? 'unscheduled' : ''}`;

  return (
    <div className={cardClass}>
      {/* Header */}
      <div className="card-header">
        <div>
          <h3 className="location-name">{group.locationName}</h3>
          <span className="location-code">{group.locationCode}</span>
        </div>
        <span className="group-id">{group.id}</span>
      </div>

      {/* Assignment */}
      <div className="assignment">
        {isScheduled ? (
          <>
            <div className="badge inspector">
              <span>👤</span> {group.inspectorName}
            </div>
            <div className="badge date">
              <span>📅</span> {formatDate(group.scheduledDate)}
            </div>
          </>
        ) : (
          <div className="badge warning">
            <span>⚠️</span> No inspector available
          </div>
        )}
      </div>

      {/* Bookings List */}
      <div className="bookings">
        <h4>Factories ({group.bookings.length})</h4>
        {group.bookings.map((booking, idx) => (
          <div key={booking.id} className="booking-row">
            <span className="num">{idx + 1}.</span>
            <div className="booking-info">
              <span className="factory">{booking.factoryName}</span>
              {/* 
                TODO: Add product name and quantity here
                Expected output: "Cotton T-Shirt • 500 units"
              */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

