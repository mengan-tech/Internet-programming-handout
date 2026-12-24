1. Is DELETE still idempotent if the second call returns 404?
Yes. Idempotent means that doing it once or many times leaves the server's data the same. After the first call, event 2 is gone. After the second, it's still gone. Only the status code changes.

2. Who blocks the response without CORS, and why can curl read it?
The browser blocks it, because ports 5173 and 3000 are different origins. The server still answers. curl isn't a browser, so it doesn't follow that rule.

3. Who creates EventsService, when, and how many?
NestJS creates it when the app starts, and it creates only one. The events controller and BookingsService share it, so they see the same events. This is dependency injection.

4. Which line refuses "booked": 50, and what happens without it?
forbidNonWhitelisted: true refuses it with 400. Without that line, whitelist: true removes booked silently, so the event is created with booked: 0.

5. Why is the seats rule in BookingsService?
The service has the saved data, so it knows how many seats are left. The Vue form can be skipped with curl, so it isn't safe alone. The controller should only connect HTTP to the service, and the unit tests can check the rule without a server.

