## 1. In EventList, what goes wrong if you use the array index as key and the list gets filtered while a card has local state (for example an open details panel)?

- with the index as key mean keep each compnent tied to the same event. Using key = "e.id" this state of code.

## 2. Why is visible a computed and not a function called from the template? What is the difference when you type in the search box?

- computed mean is a function that use to calculates. when something changes like a reactive. 

- visible is a like a list of events but the user choose only once to display.

## 3. EventCard emits book instead of changing event.booked. Give two reasons. 

- Keep data changes controoled by the parent: eventCard is the child component. it receive data through props.
- keep the data consistent: EventCard should handle displaying the event and notifying the parent.

## 4. You write const { booked } = reactive(event); booked++. The page does not change. Why?

- Disconnect the variable from reactivive:
    - make the object react immediatly 
- should update the property on the reactive object

## 5. Where does myBookings live, and why not in EventCard or EventList?

- mybookings should live in the parent component that manages the application's booking state.