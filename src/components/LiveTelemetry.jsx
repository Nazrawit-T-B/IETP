import Nav  from "/src/components/nav.jsx";
export default function LiveTelemetry() {
  return(
    <>
    <Nav />
<main className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 p-4">
 
  <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
    <LoadC />
    <LoadP />
    <Temperature />
    <LoadCapacity />
  </div>
   <TestbenchHeader />
  <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
    <WarningEvents />
    <TimeInLoadLevel />
  </div>
</main>
    </>
  )
}