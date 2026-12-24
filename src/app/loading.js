export default function Loading() {
  return (
    <main className="page-loading" id="main" aria-busy="true" aria-label="Loading portfolio">
      <p className="visually-hidden" role="status">Loading</p>
      <span className="loading-line" aria-hidden="true"><i /></span>
    </main>
  );
}
