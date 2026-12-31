export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return <span className={`brand-wordmark${inverse ? ' brand-inverse' : ''}`}>
    <span className="brand-symbol" aria-hidden="true"><i/><i/><i/></span>
    <span>circle<span className="brand-up">up</span><span className="brand-period">.</span></span>
  </span>;
}
