/*
  Nyckeltal som glasrutor i en mörk hero (dec 2026, fas G). Ersätter de
  grå banden med stora siffror på /om-oss och köpguiden: siffrorna står
  i samma glasrutor som prisrutorna på startsidan, på bilden, i stället
  för i ett eget band under den.
*/
export type Tal = { varde: string; etikett: string };

export default function Nyckeltal({ tal, className = "" }: { tal: Tal[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-3 max-w-3xl ${className}`}>
      {tal.map((t) => (
        <div
          key={t.etikett}
          className="flex flex-col-reverse justify-end glasruta rounded-card border border-white/15 bg-white/10 backdrop-blur-md px-4 py-4 lg:px-5 lg:py-5 transition-colors duration-200 hover:bg-white/[0.16] hover:border-white/30"
        >
          <dt className="type-caption text-white/70 mt-1.5">{t.etikett}</dt>
          <dd className="text-[28px] lg:text-[36px] leading-none font-extrabold tracking-[-0.035em] tabular-nums text-white">
            {t.varde}
          </dd>
        </div>
      ))}
    </dl>
  );
}
