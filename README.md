# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the demo
Use Node.js 24 LTS with npm. Run these commands in the project directory.

~~~sh
npm ci
npx tsc --noEmit
node checks.cjs
npx expo start
~~~

Press w for the browser or scan the QR code with an Expo Go version compatible with SDK 58.

## Try a reservation
Choose Book a table. The initial selection is a future Friday at 19:00 for four in Tashkent. Select 20:00 to see a fully booked hour and return to 19:00. Enter a fictional name and 7–15 phone digits. Continue and add one Plov and two Achichuk salads. Check 91 000 UZS and 18:00. Confirm and find your reference in My Bookings. Reload to check persistence, then cancel to release the table.

This is an offline classroom demo. Slots last an hour. Three sample tables seat two, four and six. Pre-orders close two hours before arrival. A confirmed pre-order supplies a simulated kitchen ticket on this device. No real orders are sent. Use fictional data because local storage is unencrypted. Food illustrations are AI-generated.

## Design and checks
[Wireframes](docs/wireframes) · [UML](docs/uml) · [Feature specs](specs) · [Screenshots](docs/screenshots)

The wireframes and user flow are photographs of hand-drawn sketches. The UML diagrams are digital references. Web checks in Edge covered navigation, an unavailable slot, invalid contact details, totals, confirmation, reload and cancellation. The service checks cover the two-hour boundary, competing reservations, kitchen timing and cancellation. Physical devices have not been tested.

![Pre-order](docs/screenshots/Pre-order.png)
