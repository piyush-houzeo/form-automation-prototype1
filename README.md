# Form Automation Prototype

Automatically extract form fields from PDF documents (like MLS Land Data Forms) and convert them into a structured, submittable HTML form.

## How It Works

![PDF Form Processing Flow](./PDF to IDX_RESO Autofill Pipeline (1).png)

## Processing Flow

The pipeline runs in three steps:

1. **AI Setup** — `ai.js` initializes the AI client/configuration used for field mapping later in the pipeline.
2. **Extract** — `1-extract.js` parses the source PDF using `pdf-parse`, pulling out raw field labels, blank markers, and character-length constraints.
3. **Map Fields** — `2-map-fields.js` normalizes the extracted fields into a structured JSON schema, capturing each field's label, input type, and validation rules (required, max length), grouped by section, using the AI setup from step 1.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [Git](https://git-scm.com/)

## Setup

1. Clone the repo:
```bash
   git clone https://github.com/piyush-houzeo/form-automation-prototype1.git
   cd form-automation-prototype1
```

2. Install dependencies:
```bash
   npm install
```

3. Create a `.env` file in the project root and add your Gemini API key:

GEMINI_API_KEY=your_actual_key_here


   **Getting a key:**
   - Generate your own free key at [Google AI Studio](https://aistudio.google.com/app/apikey), **or**
   - If you don't have one, contact for a shared key to use for testing.

   > `.env` is git-ignored and never committed — this step must be done manually on every machine/clone.

## Usage

Run the scripts in this order:

```bash
node ai.js
node 1-extract.js
node 2-map-fields.js
```

## Project Structure

form-manager/
├── ai.js # AI client setup / configuration
├── 1-extract.js # Parses PDF fields using pdf-parse
├── 2-map-fields.js # Converts extracted fields into structured JSON
├── test.js # Test script
├── package.json
└── .env # Your local API key (not committed)