# RoadSoS AI — System Architecture

## Frontend Architecture

```mermaid
flowchart TB
    subgraph Client["React Client (Vite)"]
        Pages[Pages: Landing, Dashboard, Map, AI, Analytics...]
        Components[Components: SOS, Map, Modals]
        Context[Context: Auth, Theme, Emergency]
        Hooks[Hooks: Geolocation, Voice SOS]
        API[API Service Layer - Axios]
    end
    Pages --> Components
    Pages --> Context
    Components --> Hooks
    Context --> API
```

## Backend Architecture

```mermaid
flowchart TB
    subgraph Server["Express API"]
        Routes[Routes: auth, sos, ai, analytics...]
        Middleware[JWT Auth Middleware]
        Models[Mongoose Models]
        Utils[AI Severity + Mock Services]
    end
    Routes --> Middleware
    Routes --> Models
    Routes --> Utils
    Models --> MongoDB[(MongoDB)]
```

## API Flow — SOS Trigger

```mermaid
sequenceDiagram
    participant U as User App
    participant API as Express API
    participant DB as MongoDB
    participant C as Emergency Contacts

    U->>API: POST /sos/trigger + GPS
    API->>DB: Create SOSAlert
    API->>DB: Save Location
    API->>C: Notify contacts (simulated)
    API-->>U: alert + shareToken + nearby services
```

## AI Workflow — Severity Analysis

```mermaid
flowchart LR
    A[Upload Image] --> B[Multer Buffer]
    B --> C[aiSeverity.js]
    C --> D[Severity + Confidence]
    D --> E[Save AIAnalysis]
    E --> F[Return to UI + Charts]
```

## Database Collections

- **Users** — auth, profile, preferences
- **EmergencyContacts** — family contacts
- **SOSAlerts** — active/resolved emergencies
- **AccidentReports** — detection events
- **Locations** — GPS trail per SOS
- **AIAnalysis** — severity predictions

## Scalability Notes

- Stateless API → horizontal scale on Render/Railway
- MongoDB Atlas for production
- WebSocket layer (future) for live tracking
- Government API gateway for 108/112
