export default function ProjectLoading() {
  return (
    <main className="page-loading" id="main" aria-busy="true" aria-label="Loading project">
      <p className="visually-hidden" role="status">Loading project</p>
      <span className="loading-line" aria-hidden="true"><i /></span>
    </main>
  );
}
