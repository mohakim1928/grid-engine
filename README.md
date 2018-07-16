# grid-engine

A highly configurable system for workflow orchestration, real-time data visualization, and asynchronous task processing.

grid-engine provides a unified platform designed to manage complex distributed workflows, aggregate and visualize real-time data streams, and handle asynchronous background tasks efficiently. By integrating workflow orchestration, dynamic task processing, and tailored data visualization components, the system allows users to build robust, data-intensive operational systems.

## Features

*   **Workflow Orchestration:** Defines and executes multi-step workflows via managed steps and a powerful task queue handler.
*   **Real-time Data Visualization:** Features dedicated components for displaying dynamic data, including specialized charting components like `heatmap_component` for detailed aggregation views.
*   **Asynchronous Task Processing:** Implements a scalable system to manage background jobs using distributed task queue handling.
*   **Dynamic Worktree Management:** Manages operational data sets and workstreams, allowing for granular control over execution paths.
*   **System Configuration:** Provides mechanism for configuring operational parameters, logging, and API route definitions.
*   **Extensible Framework:** Includes registration mechanisms (for signals, tools, and components) ensuring high configurability and extensibility.
*   **Infrastructure as Code (IaC):** Defines foundational infrastructure using Terraform for repeatable deployment and scaling.

## Architecture Highlights

The core system is implemented using a modular architecture divided into core services and front-end components:

*   **Orchestration Layer:** Manages the flow of tasks through `daemon_step` execution and the `task_queue_handler`.
*   **Data & Tracking Layer:** Handles specific tracking data, such as spending aggregation (`spending_aggregation.ts`), spatial data management (`map_data.ts`), and artifact definition (`artifact_types.ts`).
*   **User Interface Layer:** Built with modern components for fluid data interaction, including layout management (`layout.tsx`), sidebar definition, and visualization components.
*   **Backend & APIs:** Exposed via defined routes and secure API clients to facilitate real-time data interaction.
*   **Infrastructure Management:** Deploys the necessary infrastructure definitions using Terraform (`.tf` files).

## Setup

### Prerequisites

To set up and run `grid-engine`, you need:

*   Node.js and npm
*   Terraform installed
*   A database setup (assumed for persistence)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/mohakim1928/grid-engine.git
    cd grid-engine
    ```

2.  **Initialize dependencies:**
    ```bash
    npm install
    ```

3.  **Run Infrastructure setup (Optional):**
    To provision the base infrastructure defined in the Terraform files:
    ```bash
    terraform init
    terraform apply
    ```

### Running the Application

The application components run as asynchronous services and serve APIs. The specific running commands depend on which service is being initialized (e.g., running the daemon steps, starting the API server).

For development, focus on setting up your required environment variables (e.g., database credentials, API keys) defined in the configuration structure.