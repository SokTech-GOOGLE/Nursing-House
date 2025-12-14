# Nursing House - Project Blueprint

## Overview

Nursing House is a comprehensive online platform designed to provide nursing students with a vast repository of questions and answers, complete with diagrammatic illustrations. The goal is to create an engaging and effective learning tool that covers the entire nursing curriculum, from freshman to senior year. The application is created by Akin S. Sokpah from Liberia.

## Design and Style Guide

*   **Color Palette:**
    *   Primary: #4F46E5 (Indigo)
    *   Secondary: #10B981 (Emerald)
    *   Background: #F9FAFB (Gray-50)
    *   Text: #111827 (Gray-900)
    *   Accent: #F59E0B (Amber)
*   **Typography:**
    *   Headings: "Poppins", sans-serif, bold
    *   Body: "Inter", sans-serif
*   **Layout:**
    *   Clean, modern, and responsive design.
    *   Use of cards to display modules and questions.
    *   Ample white space to improve readability.
*   **Iconography:**
    *   Use icons from a library like Heroicons to supplement text and improve visual communication.

## Features

*   **Homepage:**
    *   A welcoming hero section with a brief introduction to Nursing House.
    *   A grid of cards representing the different learning modules.
*   **Module Pages:**
    *   A dedicated page for each module.
    *   Questions presented in a clear, easy-to-read format.
    *   An interactive way to reveal answers (e.g., a button or a toggle).
    *   Diagrams to illustrate complex concepts.
*   **Search Functionality:**
    *   A search bar to allow users to find specific questions or topics.
*   **User Accounts:**
    *   (Future) Allow users to track their progress and save their favorite questions.

## Project Structure

*   `/src/app/`: Main application directory.
    *   `/src/app/layout.tsx`: Root layout.
    *   `/src/app/page.tsx`: Homepage.
    *   `/src/app/modules/[slug]/page.tsx`: Dynamic pages for each module.
    *   `/src/app/components/`: Reusable components.
    *   `/src/app/lib/`: Utility functions and data.
        *   `/src/app/lib/questions.ts`: Data for questions and answers.

## Current Plan

1.  **Create the initial project structure and UI.**
2.  **Populate the application with the initial set of questions provided by the user.**
3.  **Implement the homepage with a modern design.**
4.  **Create a dynamic module page to display questions and answers.**
5.  **Add styling to make the application visually appealing and user-friendly.**
6.  **Add more questions to the application.**
