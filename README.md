## Welcome to Słownik 2.0!

This project is a port of my original Quasar/Vue.js Polish learning website to React with TypeScript. I've decided to specialise in TypeScript rather than continuing to jump between different programming languages. I've tried that for five years, and it hasn't worked for me.

## Development Notes

- **Created a reusable `WordCard` component** to display dictionary entries. The component receives its data through props, allowing different pages to reuse the same UI with different content.
- **Created a separate `GenderedWordCard` component** for entries that have masculine and feminine Polish translations (e.g. occupations).
  - The standard `WordCard` expects `english`, `polish`, and `image` props.
  - Gendered entries have a different data structure: `english`, `Mpolish`, `Fpolish`, and `image`.
  - Rather than making the standard component's props optional to accommodate both data structures, I created a dedicated component with its own required props.
  - This keeps the components focused on their intended purpose and allows TypeScript to help catch missing or incorrectly supplied data.

NOTE: This component structure also allows for future language expansion. Languages such as Italian, Spanish and French have grammatical gender, so the ability to support masculine and feminine translations will be useful as the dictionary grows.

