export function PageHeader({ title, dek }: { title: string; dek: string }) {
  return (
    <header className="page-header">
      <h1 className="type-h1">{title}</h1>
      <p className="dek type-body">{dek}</p>
    </header>
  );
}
