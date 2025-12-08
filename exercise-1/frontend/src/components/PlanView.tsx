import { useState } from 'react';
import { PlanCard } from './PlanCard';
import { confirmPlan } from '../services/api';
import type { InspectionGroup } from '../types';

interface PlanViewProps {
  groups: InspectionGroup[];
  onSuccess: () => void;
  onCancel: () => void;
}

export function PlanView({ groups, onSuccess, onCancel }: PlanViewProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scheduled = groups.filter(g => g.inspectorId !== null);
  const unscheduled = groups.filter(g => g.inspectorId === null);

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      await confirmPlan(groups);
      setLoading(false);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed');
      setLoading(false);
    }
  };

  return (
    <div className="plan-view">
      {/* Summary */}
      <div className="summary">
        <h2>Inspection Plan</h2>
        <div className="stats">
          <div className="stat">
            <span className="value">{groups.length}</span>
            <span className="label">Groups</span>
          </div>
          <div className="stat good">
            <span className="value">{scheduled.length}</span>
            <span className="label">Scheduled</span>
          </div>
          {unscheduled.length > 0 && (
            <div className="stat warn">
              <span className="value">{unscheduled.length}</span>
              <span className="label">Unscheduled</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="error-msg">⚠️ {error}</div>
      )}

      {/* Cards */}
      <div className="cards">
        {scheduled.map(g => <PlanCard key={g.id} group={g} />)}
        
        {unscheduled.length > 0 && (
          <>
            <h3 className="section-warn">Unscheduled</h3>
            {unscheduled.map(g => <PlanCard key={g.id} group={g} />)}
          </>
        )}
      </div>

      {/* Actions */}
      <div className="actions">
        <button className="btn-secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </button>
        <button 
          className="btn-primary" 
          onClick={handleConfirm}
          disabled={loading || scheduled.length === 0}
        >
          {loading ? 'Confirming...' : `Confirm (${scheduled.length})`}
        </button>
      </div>
    </div>
  );
}

