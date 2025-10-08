import { getEffectiveEmail, isALR } from '../../src/lib/session'
import EventsClient from '../../app/components/EventsClient';
import EmailContextSwitcher from '../../app/components/EmailContextSwitcher'
import { findMondayItemsByMirror, getMondayIds, getMondayRows, extractColumnSync  } from '../../src/lib/monday-adapter' // or '@/lib/monday-adapter' if you use that alias
import PopupLink from '../../app/components/PopupLink'; // adjust path if needed


async function getConnectIds(emailAddress) {
  var itemIds = [] 
  const billingColumns = `{ column_id: "email__1", column_values: "${emailAddress}" }`;
  const billingIds = await getMondayIds(6715772397, billingColumns)
  //console.log(`Billing Ids: ${JSON.stringify(billingIds)}`)

  const contactColumns = `{ column_id: "email", column_values: "${emailAddress}" }`;
  const contactIds = await getMondayIds(2856289170, contactColumns)
  //console.log(`Contact  Ids: ${JSON.stringify(contactIds)}`)

  if (billingIds.length===0 && contactIds.length===0) return []

  var rules = `[`
  if (billingIds.length > 0) {
    rules += `{column_id: "connect_boards73__1", compare_value:[${billingIds}], operator: any_of}`
  }
  if (contactIds.length > 0) {
    rules += `{column_id: "connect_boards", compare_value:[${contactIds}], operator: any_of}`
  }
  if (billingIds.length > 0 && contactIds.length > 0) {
    rules += `] operator:or`
  } else {
    rules += `]`
  }
  
  var orderBy = `{column_id: "event_date00", direction: desc}`
  //console.log(`rules: ${rules}`)
  const column_values = `"text9","event_date00", "date","link_to_mo_venues3__1","people","status_17__1"`

  const eventRows = await getMondayRows(2978553396, rules, column_values)

  return (eventRows || []).map((it) => ({
    eventId : extractColumnSync(it, "Event Id"),
    name: it.name,
    mondayId: it.id,
    venue: extractColumnSync(it, "Venue Name"),
    startDate: extractColumnSync(it, "Event Start Date"),
    endDate: extractColumnSync(it, "Event End Date"),
    dates: `${extractColumnSync(it, "Event Start Date")}${extractColumnSync(it, "Event End Date") ? " - " + extractColumnSync(it, "Event End Date"): ""}`,
    band: it.name.split(" - ")[1],
    booker: extractColumnSync(it, "Booker")
  }));
}


export default async function DashboardPage() {

  var emailAddress = await getEffectiveEmail()

  const showSwitcher = isALR(emailAddress)

  console.log (`Email Address: ${emailAddress}  - isALR: ${showSwitcher}`)

  console.log(`Start getting Monday: ${(new Date()).toJSON().slice(0, 19).replace(/[-T]/g, ':')}`)

  const eventData = await getConnectIds(emailAddress)
  
  console.log(`Finished getting Rows (${eventData.length}): ${(new Date()).toJSON().slice(0, 19).replace(/[-T]/g, ':')}`)
  
  return (

          <main className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Events</h1>
      </div>

      {/* Client component handles radio + filtering locally */}
      <EventsClient rows={eventData} defaultRange="all" />
    </main>
)}


