# Project Pathfinder

 Project Pathfinder is a lightweight frontend application for discovering and exploring open source projects. It provides a clean interface to browse projects, filter them by language and difficulty, and quickly access their repositories.

## Overview

This project is designed as a frontend demo for an open source project discovery tool. It focuses on simplicity, clarity, and extensibility. The data is currently static but structured in a way that supports future integration with APIs such as GitHub.

The goal is to help users find relevant projects based on their skill level, preferred programming language, and learning goals.

## Features

- Display a grid of open source project cards
- Filter projects by programming language
- Filter projects by difficulty level
- Combine multiple filters at the same time
- Live project count based on active filters
- Responsive layout for different screen sizes
- Light and dark theme support using CSS variables
- Clean card-based UI for easy scanning
- Vanilla JavaScript implementation with no frameworks

## Tech Stack

- HTML
- CSS
- JavaScript 

## Project Structure

The project is contained in a single HTML file, CSS and JavaScript.

Main sections include:

- Data layer: stores project information in a structured format
- State layer: manages filter selections
- UI layer: handles rendering of filters and project cards
- Logic layer: handles filtering and data transformation

## Data Model

Each project follows this unified schema:
