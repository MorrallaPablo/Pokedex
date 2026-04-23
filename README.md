# Pokedex - Angular SPA

A modern Single Page Application (SPA) built with Angular 25 that consumes the [PokeAPI](https://pokeapi.co/api/v2/) to display Pokemon information.

## Features

- 📋 **List Page** - Browse Pokemon with pagination (20 per page, 60 total)
- 🔍 **Detail Page** - View comprehensive information for each Pokemon
- ⏳ **Loading States** - Visual feedback during API requests
- ❌ **Error Handling** - User-friendly error messages with retry functionality
- 🎨 **Responsive Design** - Works across different screen sizes
- 🖼️ **Pokemon Cards** - Each entry displays image, name, and ID

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v11 or higher recommended)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/MorrallaPablo/Pokedex
cd Pokedex
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```
or
```bash
ng serve
```

4. Open your browser and navigate to `http://localhost:4200/`

### Building for Production

To build the project for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Technical Decisions

### Architecture & Framework
- **Angular 21.2.0 (v25)** - Latest stable version with improved performance and DX
- **Standalone Components** - Modern Angular architecture without NgModules, reducing boilerplate
- **TypeScript 5.9.2** - Strong typing for better code quality and maintainability

### State Management & Data Flow
- **RxJS 7.8.0** - Reactive programming for handling asynchronous operations
- **HttpClient** - Angular's built-in HTTP client for API communication
- **Observables** - Used throughout for async data streams and error handling

### Routing & Navigation
- **Angular Router** - Client-side routing for seamless SPA navigation
- **Route Parameters** - Dynamic routing for Pokemon detail pages (`/pokemon/:id`)
- **Wildcard Route** - Redirects unknown routes to the list page

### Styling Approach
- **Pure CSS** - No external UI frameworks (Bootstrap, Material, etc.) for simplicity
- **CSS Grid & Flexbox** - Modern layout techniques for responsive design
- **CSS Variables** - Type-based color coding for Pokemon types
- **Gradient Backgrounds** - Visual polish with minimal overhead

### Data Models
- **TypeScript Interfaces** - Strong typing for Pokemon data structures
- **Separate Models** - `pokemon-list.interface.ts` and `pokemon-detail.interface.ts`
- **Type Safety** - Compile-time checking for API responses

### Pagination Strategy
- **Client-Side Pagination** - 20 Pokemon per page
- **Offset-Based** - Uses PokeAPI's `offset` and `limit` parameters
- **Minimum 3 Pages** - Loads 60 Pokemon

### Error Handling
- **Three States** - Loading, Error, Success
- **Retry Mechanism** - Button to retry failed requests
- **User Feedback** - Clear error messages explaining what went wrong

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   ├── pokemon-list.interface.ts    # List page data models
│   │   └── pokemon-detail.interface.ts  # Detail page data models
│   ├── pages/
│   │   ├── pokemon-list/                # List page component
│   │   │   ├── pokemon-list.component.ts
│   │   │   ├── pokemon-list.component.html
│   │   │   └── pokemon-list.component.css
│   │   └── pokemon-detail/              # Detail page component
│   │       ├── pokemon-detail.component.ts
│   │       ├── pokemon-detail.component.html
│   │       └── pokemon-detail.component.css
│   ├── services/
│   │   └── pokeapi.service.ts           # PokeAPI HTTP service
│   ├── app.config.ts                    # App configuration
│   ├── app.routes.ts                    # Route definitions
│   └── app.ts                           # Root component
├── styles.css                           # Global styles
└── index.html                           # Entry point
```

## Limitations

### Performance & Caching
- **No Caching** - Every navigation fetches fresh data from the API, which can be slow
- **No State Persistence** - Page refreshes reset to the first page
- **Sequential Requests** - Detail page makes multiple HTTP requests for sprite data

### User Experience
- **No Search Functionality** - Users must paginate through to find specific Pokemon
- **No Filtering** - Cannot filter by type, generation, or other criteria
- **No Sorting Options** - Fixed ID order from the API

### Technical Constraints
- **Limited Offline Support** - Requires active internet connection to function
- **API Rate Limiting** - PokeAPI has rate limits that may affect performance with rapid requests
- **No Progressive Web App** - Not installable or usable offline
- **No Service Workers** - No background sync or push notifications

### Testing
- **No Unit Tests Implemented** - Test files exist but tests need to be written
- **No E2E Tests** - End-to-end testing not configured
- **No CI/CD Pipeline** - Manual testing required before deployment

### Design & Accessibility
- **Basic Styling** - Functional but minimal design without advanced UI components
- **Limited Accessibility** - No ARIA labels, keyboard navigation could be improved
- **No Dark Mode** - Single color scheme only
- **Desktop-First** - While responsive, optimized for desktop viewing

### Scalability
- **Hard-Coded Limits** - Page size (20) is not configurable
- **No Lazy Loading** - All component code loads upfront
- **No Code Splitting** - Single bundle for the entire application

## API Reference

This application consumes the [PokeAPI](https://pokeapi.co/):
- **List Endpoint**: `https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`
- **Detail Endpoint**: `https://pokeapi.co/api/v2/pokemon/{id}`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This work is realeased uncer CCO.

## Acknowledgments

- [PokeAPI](https://pokeapi.co/) - Free RESTful Pokemon API
- [Angular Team](https://angular.dev/) - Framework and CLI
- Pokemon sprites and data © Nintendo/Game Freak
