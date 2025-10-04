# Contactly

A full-stack application built with ASP.NET Core Web API (.NET 8.0) backend and Angular 18 frontend.

## Project Structure

- `WebApi/` - ASP.NET Core Web API project
- `Frontend/` - Angular 18 frontend application

## Prerequisites

- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js](https://nodejs.org/) (v18 or later)
- [Angular CLI](https://angular.io/cli)

## Getting Started

### Backend (Web API)

1. Navigate to the WebApi directory:
   ```bash
   cd WebApi
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the application:
   ```bash
   dotnet run
   ```
   
   The API will be available at `https://localhost:5001` and `http://localhost:5000`.

### Frontend (Angular)

1. Navigate to the Frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   ng serve
   ```
   
   The frontend will be available at `http://localhost:4200`.

## Development

The backend API and frontend can be developed separately. For production, the Angular application can be built and served from the ASP.NET Core application.

## API Endpoints

By default, the Web API includes:
- Weather forecast endpoint for testing
- Basic API controllers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Submit a pull request