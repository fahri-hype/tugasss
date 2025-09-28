# **App Name**: Base Camp

## Core Features:

- User Authentication: Authenticate users with email and password via Firebase Authentication. The authentication process will check user credentials against those stored by Firebase.
- Protected Dashboard: Grant access to the dashboard and other pages only to authenticated users. Unauthorized users will be redirected to the login page. Pages include Dashboard, Users, Products, and Settings.
- User Management (CRUD): Create, read, update, and delete user accounts via Firebase Realtime Database, each with a name, email, and role.
- Product Management (CRUD): Enable CRUD operations for products (name, description, price) using Firebase Realtime Database.
- Form Validation and Handling: Validate user inputs using React Hook Form and display user-friendly error messages. Clear existing messages on new events. Implement loading states for asynchronous operations like login or data updates.
- Data Presentation: Present Users and Products in a table layout, which includes a listing of the data as well as a row of action buttons.

## Style Guidelines:

- Primary color: Slate blue (#778899) for calm professionalism.
- Background color: Light gray (#F0F8FF), nearly white, provides a clean, unobtrusive background that ensures readability and focuses user attention on the content and interactive elements.
- Accent color: Teal (#008080) for interactive elements and highlights, used to draw the user's eye to key actions without being overwhelming. For use in borders, form field highlights, etc.
- Body and headline font: 'Inter', a sans-serif font, to be used in both the body and headlines.
- Employ a consistent layout across all pages, with a sidebar for navigation and a main content area. Use Tailwind CSS grid and flexbox utilities to create a responsive design that adapts to different screen sizes.
- Incorporate subtle transitions for loading states, form submissions, and page transitions. For example, use fade-in effects for new content or spinner animations for loading indicators.
- Use a consistent style for icons throughout the application. The icons should complement the overall clean and modern design. Prefer solid filled icons over outlined ones.