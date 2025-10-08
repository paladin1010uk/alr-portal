import { findMondayFullItem } from '../../src/lib/monday-adapter' // or '@/lib/monday-adapter' if you use that alias

export default async function EventsPage() {
  const data = await findMondayFullItem ( Number(process.env.BOARD_ID_CONTACTS), 'email', 'acaceresk@gmail.com' )
  return <pre className="p-4 bg-neutral-100 rounded">{JSON.stringify(data, null, 2)}</pre>
}