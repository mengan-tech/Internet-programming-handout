import { INestApplication, ValidationPipe } from '@nestjs/common';

// Shared by main.ts and the e2e tests, so tests run the app exactly as it runs for real
export function configureApp(app: INestApplication) {
  // Validate every request body and query against its DTO class
  app.useGlobalPipes(
    new ValidationPipe({

      // whitelist removes extra fields from the request body, so that a client cannot send `id` or `booked` to create an event.
      whitelist: true, // strip properties that are not in the DTO...

      // extra fields are removed silently by default, but we want to be strict and refuse them with a 400 error. 
      // This is important for security: if a client sends extra fields, it may be trying to exploit a bug in the server.
      forbidNonWhitelisted: true, // ...or rather, refuse the request with 400'

      // the rules are checked, but the service gets a plain object
      transform: true, // turn the plain JSON into an instance of the DTO
    }),
  );
  // Allow the Vue dev server to call this API from the browser (lecture: CORS)
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? 'http://localhost:5173' });

  // Answers Questions 2:
  // if the client sents a request body {"title": "Hi", "capacity": 0, "booked": 99}
  // got a 7 fields missing 

  // Answer Question 3: (what happend to "booked": 99)
  // The "booked" field is removed because it's not part of the CreateEventDto and forbidNonWhitelisted is set to true.
}
