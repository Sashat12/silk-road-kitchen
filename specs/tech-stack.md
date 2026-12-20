# Technical choices
Expo and React Native with TypeScript support Android, iOS and web. Expo Router file routes share a bottom tab bar. StyleSheet uses ivory, deep teal and terracotta. Primary controls use 18 px text and at least 56 px height.
Local TypeScript data supplies four dishes and three tables. AsyncStorage keeps demo bookings on one device without a server. Use fictional contact details. No cloud sync or payment SDK.
## Model (docs/uml)
Customer(name, phone) owns Booking(number, customer, date, time, guests, table, status, optional preOrder). Table(number, seats) is checked per hour. Status moves from requested to confirmed to cancelled. PreOrder owns positive OrderItems(item, quantity). MenuItem(name, category, priceUZS, prepMinutes, photo, description) provides unit data. Functions compute subtotals, total and kitchen start assuming parallel cooking. A confirmed order doubles as a local kitchen ticket.
## Run
npm ci then npx expo start. Scan with a compatible Expo Go or press w. Run npx tsc --noEmit for types.
