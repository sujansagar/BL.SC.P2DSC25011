### Sorting Strategy
The feed is organized dynamically using a dual-layered sorting approach:

Weight: Items with higher priority weights are moved to the top.

Recency: If weights are equal, the latest timestamp takes precedence to ensure chronological relevance.

## Data Retrieval & Display
### The "Top 10" Algorithm
To maintain a clean user interface, the system displays a curated list of the most relevant alerts:

Step 1: Apply the global sort (Priority > Timestamp).

Step 2: Use a slice(0, 10) operation to extract the primary notification stack.

### User-Defined Filtering
Users can toggle their view to focus on specific notification types. The system supports discrete filtering for:

Placement updates

Result summaries

Event triggers

### Pagination Model
To optimize performance and reduce payload size, the system utilizes an offset-based pagination strategy:

Current Page: Tracks the user's progress through the stack.

Limit: Defines the number of records per request.

Method: Implemented via slice() to manage data chunks efficiently.

## System Observability
### Logging Middleware
All notification lifecycle events are captured via a standardized logging utility. This ensures traceability across the stack.