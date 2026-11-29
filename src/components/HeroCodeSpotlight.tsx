import { CSSProperties } from 'react';

const CODE_LINES = [
  'from django.db import models, transaction',
  'from rest_framework.views import APIView',
  'class PermitRuleEngine(WorkflowProcessor):',
  '    def evaluate(self, application_id: int) -> RuleResult:',
  '        with transaction.atomic():',
  '            rules = BusinessRule.objects.filter(active=True).order_by("priority")',
  '            return self.apply_regulatory_steps(application_id, rules)',
  'SELECT a.permit_id, s.status, COUNT(*) OVER (PARTITION BY s.region)',
  'FROM dfmr_applications a INNER JOIN workflow_steps s ON a.id = s.app_id',
  'WHERE s.updated_at >= NOW() - INTERVAL 30 DAY ORDER BY a.created_at DESC;',
  'def route_capital_allocation(tiers: list[AccountTier], amount: Decimal):',
  '    for tier in sorted(tiers, key=lambda t: t.priority):',
  '        allocated = min(amount, tier.remaining_cap)',
  '        dispatch_recovery_transfer(tier.account_id, allocated)',
  '@scheduled_task(cadence="daily|monthly|quarterly", retry=3)',
  'def run_operational_activity_sync(batch_date: date) -> dict:',
  '    metrics = sql_routine.fetch_departmental_logs(batch_date)',
  '    return audit_pipeline.persist_and_notify(metrics)',
  'CREATE INDEX idx_permit_status_region ON dfmr_applications (status, region_code);',
  'const syncDashboard = async (endpoint: string) => await fetch(endpoint);',
];

function CodeGridText() {
  // Repeat lines to fill wide/tall viewports cleanly without gaps
  const rows = [...CODE_LINES, ...CODE_LINES, ...CODE_LINES];
  return (
    <div className="flex h-full w-full flex-col justify-between gap-2.5 p-4 sm:p-6 font-mono text-[11px] sm:text-xs leading-relaxed tracking-wide whitespace-nowrap overflow-hidden select-none">
      {rows.map((line, idx) => (
        <div key={idx} className="flex gap-8 opacity-95">
          <span>{line}</span>
          <span className="hidden md:inline">{CODE_LINES[(idx + 7) % CODE_LINES.length]}</span>
          <span className="hidden xl:inline">{CODE_LINES[(idx + 13) % CODE_LINES.length]}</span>
        </div>
      ))}
    </div>
  );
}

interface HeroCodeSpotlightProps {
  className?: string;
}

/**
 * Dual-layer monospace code backdrop:
 * - Subtle base layer (opacity-[0.04]) visible across the dark canvas
 * - Brighter overlay (text-neutral-400/70) revealed inside a 220px cursor spotlight
 *   driven strictly via CSS custom properties (--mouse-x, --mouse-y, --spotlight-opacity).
 */
export function HeroCodeSpotlight({ className = '' }: HeroCodeSpotlightProps) {
  const spotlightMaskStyle: CSSProperties = {
    opacity: 'var(--spotlight-opacity, 0)',
    maskImage:
      'radial-gradient(220px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)',
    WebkitMaskImage:
      'radial-gradient(220px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), black 0%, transparent 100%)',
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {/* Subtle base code layer */}
      <div className="absolute inset-0 text-white opacity-[0.04]">
        <CodeGridText />
      </div>

      {/* Cursor-revealed brighter code layer */}
      <div
        style={spotlightMaskStyle}
        className="absolute inset-0 text-neutral-400/70 transition-opacity duration-300 ease-out"
      >
        <CodeGridText />
      </div>
    </div>
  );
}
