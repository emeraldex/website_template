/** The carved flower from the gable, used as the logo mark. */
export function Mark({ className }: { className?: string }) {
  const petal = 'M0 -4C7 -14 7 -30 0 -44C-7 -30 -7 -14 0 -4Z';
  return (
    <svg viewBox="-50 -50 100 100" className={className} fill="currentColor" aria-hidden>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <path key={deg} d={petal} transform={`rotate(${deg}) scale(${deg % 90 ? 0.78 : 1})`} />
      ))}
    </svg>
  );
}
