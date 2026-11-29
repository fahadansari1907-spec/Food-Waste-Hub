import { useState } from 'react';
import { Leaf } from 'lucide-react';

const LOGO_SRC = '/assets/aistudio/AaImdKgY3CxABTFeky8VWQ-AaImdKgYxQgpfuI2cmuwHQ_112bc7ff.jpg';

export function BrandLogo({
  size = 'md',
}: {
  size?: 'sm' | 'md' | 'lg';
}) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'lg'
      ? 'w-12 h-12 rounded-xl'
      : size === 'sm'
        ? 'w-8 h-8 rounded-lg'
        : 'w-9 h-9 rounded-xl';

  if (failed) {
    return (
      <div
        className={`${dims} bg-neutral-950 border border-amber-500/40 flex items-center justify-center text-emerald-400 shrink-0`}
      >
        <Leaf size={size === 'lg' ? 22 : 18} />
      </div>
    );
  }

  return (
    <div
      className={`${dims} overflow-hidden bg-neutral-950 border border-amber-500/35 dark:border-amber-400/35 shrink-0 shadow-sm`}
    >
      <img
        src={LOGO_SRC}
        alt="Food Waste Hub logo"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
