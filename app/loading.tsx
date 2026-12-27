export default function Loading(){return <div aria-label="Loading" className="mt-6 space-y-3">{[1,2,3].map(i=><div key={i} className="card h-28 animate-pulse"/>)}</div>}
