# Week 5 answers:

## 1. Refresh on /events/2

- In development, if it has no file called /events/2, it sends back the index.html and then Vue router shows the right page.

- In production the server do the same. sending index.html for any path that isn't a real file.

## 2. Can a students still create an event? How, and what must stop them?
- Yes a student can still create an event. Router guard only protects the page in the browser. it doesn't protect the data on the server.

## 3. what bug would onMounted alone cause vs watch?
- onMounted runs only once when the components is created. If the users goes from page to one page in details. Vue router reuses the same 'EventDetailPage' component, because it is the same route and only the id change.

Bug: the url say '/events/3' but the page still shows event 2

## 4. why use storeToRefs(store) instead of const {events} = store?
- if you write const { event  } = store. it just copy the value right now and stop updating. storeToRefs(store) keeps each value linked to the store, so the page still updates.

## 5. Booking makes two requests. what happens if the second one fails? How could the server avoid this?
- The booking is saved ('POST /bookings' succeeded) but the events's booked number is not updated:
  - the events shows more seats left than are really free, so other students can overbook it.
  - The user sees an error and may book again

- The server checks the seats left, save the booking and updates 'booked'. If any part fails, nothing is saved. Because the server checks the seats at that moment.
