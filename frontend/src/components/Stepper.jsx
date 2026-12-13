const STEPS = ['Vehicle', 'Compare Plans', 'Proposal', 'Payment', 'Policy'];
export default function Stepper({ current }) {
  return (
    <div className="stepper">
      {STEPS.map((s, i) => (
        <div key={s} className={'step ' + (i < current ? 'done' : i === current ? 'active' : '')}>
          <span>{i < current ? '✓' : i + 1}</span>{s}
        </div>
      ))}
    </div>
  );
}
