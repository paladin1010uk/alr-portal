export const dynamic = 'force-dynamic'; // keep it static

export const metadata = {
  title: 'Booker business card',
};

export default function BookerPage({ searchParams }) {
    console.log (searchParams)
  const name  = searchParams?.name  || 'Unknown Booker';
  const email = searchParams?.email || '';

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-xl font-semibold">Booker</h1>
      <div className="space-y-2">
        <div><span className="font-medium">RACHEL TO DO </span> Needs a mockup</div>
        <div><span className="font-medium">Name:</span> {name}</div>
        {email ? (
          <div>
            <span className="font-medium">Email:</span>{' '}
            <a className="underline" href={`mailto:${email}`}>{email}</a>
          </div>
        ) : null}
      </div>
      <div><span className="font-medium">Phone:</span> 020 3732 0232</div>
      <div><span className="font-medium">Address: 36 Lexington St, London W1F 0LJ</span></div>

    </main>
  );
}
