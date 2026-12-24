# Paradise Nursery: Architecture

A single-page plant shop built with React. Users browse plants, manage a cart, read care
articles, and get **location-aware plant recommendations**: the browser finds the user's
position, reads the local weather, and asks an LLM which plants suit that climate.

```
React 18 · Vite · Redux Toolkit · React Router 6 · Chakra UI + Emotion · Framer Motion
Browser Geolocation API · OpenWeather (reverse geocoding + current weather) · OpenAI Chat Completions
```

---

## 1. Structure

```mermaid
flowchart TB
    subgraph Browser["Browser (static SPA)"]
        ROUTER["React Router<br/>/, /products, /cart,<br/>/blog, /about, /recommendations"]
        PAGES["components/<br/>LandingPage, ProductList, ShoppingCart,<br/>Blog, About, PlantRecommender, Header"]
        STORE[("Redux store<br/>cart slice")]
        DATA["data/plantsData.js<br/>catalogue"]
        AI["services/aiService.js"]
    end

    GEO["navigator.geolocation"]
    OWG["OpenWeather<br/>geo/1.0/reverse"]
    OWW["OpenWeather<br/>data/2.5/weather"]
    OAI["OpenAI<br/>chat/completions"]

    ROUTER --> PAGES
    PAGES <-->|"useSelector / dispatch"| STORE
    PAGES --> DATA
    PAGES -->|"PlantRecommender"| GEO
    PAGES --> OWG
    PAGES --> OWW
    PAGES --> AI --> OAI
```

| Path | Component | Content |
|---|---|---|
| `/` | `LandingPage` | entry page |
| `/products` | `ProductList` | plants from `data/plantsData.js` with search and a category filter; add to cart |
| `/cart` | `ShoppingCart` | quantities, totals, remove, checkout placeholder |
| `/recommendations` | `PlantRecommender` | location + weather + AI suggestions |
| `/blog`, `/about` | `Blog`, `About` / `AboutUs` | content pages |

`Header` shows the cart count from the store on every page.

---

## 2. State: Redux Toolkit cart slice

The cart is the only shared state, so the store has one slice (`src/Store/cartSlice.js`):

| Action | Effect |
|---|---|
| `addToCart(plant)` | add with quantity 1, or increase the quantity if already in the cart |
| `increaseQuantity(id)` | +1 |
| `decreaseQuantity(id)` | −1; at 1 the item is removed |
| `removeFromCart(id)` | remove the item |
| `clearCart()` | empty the cart |

`createSlice` uses Immer, so reducers are written as mutations but produce immutable updates.
Derived values (item count, total price) are computed from `state.cart.items` in the
components instead of being stored, so they can never be out of step with the items.

---

## 3. Location-aware recommendations

```mermaid
sequenceDiagram
    participant U as User
    participant C as PlantRecommender
    participant G as Geolocation API
    participant W as OpenWeather
    participant O as OpenAI

    U->>C: open /recommendations
    C->>G: getCurrentPosition()
    G-->>C: lat, lon (after the user allows it)
    C->>W: geo/1.0/reverse?lat&lon
    W-->>C: city name
    C->>W: data/2.5/weather?q=city&units=metric
    W-->>C: temperature, humidity, conditions
    C->>O: "Suggest 5 plants for {city} with climate {json}"
    O-->>C: recommendation text
    C-->>U: suggestions + care tips
```

- The user can also type a location instead of sharing their position.
- The climate is sent as a small JSON object (temperature, humidity, conditions), not as raw
  API responses, which keeps the prompt short.
- Errors (permission denied, unknown city, API failure) are caught and shown in the page.

---

## 4. Design decisions and trade-offs

| Decision | Alternative | Why | Cost |
|---|---|---|---|
| Static SPA, no backend | Node/Express API | free hosting, simple deployment | API keys end up in the browser (see below) |
| Redux Toolkit for the cart | React Context | predictable updates, DevTools, scales to more slices | some boilerplate for one slice |
| Catalogue in a JS module | product API / CMS | no backend needed for a demo | catalogue changes need a rebuild |
| Chakra UI | hand-written CSS | accessible components and theming | bundle size |
| Weather as context for the LLM | LLM only | suggestions fit the real local climate | two extra API calls |

---

## 5. Known limitations and next steps

1. **API keys in the client.** Vite embeds every `VITE_*` variable into the JavaScript
   bundle, so the OpenAI and OpenWeather keys are readable by anyone who loads the site. This
   is acceptable only for local demos. Next step: a small serverless function (Vercel or
   Cloudflare Workers) that holds the keys, calls the APIs and applies a rate limit.
2. **Persist the cart** to `localStorage` (a store subscriber or `redux-persist`), so a reload
   keeps it.
3. **Structured AI output**: ask for JSON (`name`, `light`, `water`, `why`) and render cards
   that link to matching products in the catalogue.
4. **Checkout**: Stripe Checkout through the same serverless function.
5. **Tests**: reducer tests for the cart slice (pure functions) and component tests with
   React Testing Library.
6. `services/plantService.js` is a placeholder for an external plant API and is not used yet.
