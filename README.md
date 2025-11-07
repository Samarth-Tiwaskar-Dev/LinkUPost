# Linkupost: AI-Powered LinkedIn Post Generator

<div align="center">
  <img src="https://raw.githubusercontent.com/google/prompt-gallery/main/community-prompts/linkupost/linkupost-logo.svg" alt="Linkupost Logo" width="120">
  <h1 align="center">Linkupost</h1>
  <p align="center">
    Your AI agent for creating viral LinkedIn content in seconds.
  </p>
</div>

---

**Linkupost** is a powerful web application that automates the creation of professional LinkedIn updates. Simply provide a news article, a tech breakthrough, or any topic, and Linkupost uses the Google Gemini API to generate a stunning infographic, a high-engagement caption, and strategic hashtags—all ready for you to post.

![Linkupost Screenshot](https://raw.githubusercontent.com/google/prompt-gallery/main/community-prompts/linkupost/linkupost-screenshot.png)

## ✨ Core Features

-   **📝 AI-Powered Summarization**: Distills long articles into concise, engaging summaries for a professional audience.
-   **🎨 Viral Infographic Generation**: Creates clean, modern infographics with your branding, flawless grammar, and a catchy title.
-   **✍️ High-Engagement Captions**: Writes captions using proven copywriting frameworks (Hook, Context, Insight, CTA) to maximize reach and spark conversation.
-   **📈 Strategic Hashtags**: Generates a smart mix of broad, niche, and community hashtags to improve discoverability.
-   **🔒 Quality Control**: Implements a multi-step AI process, including a dedicated proofreading step, to ensure all generated content is grammatically perfect and error-free.
-   **📚 Post History**: Automatically saves a log of your generated topics to `localStorage` to prevent duplicate posts.
-   **🚀 One-Click Sharing Workflow**: Simplifies posting by downloading the infographic and copying the caption to your clipboard, ready for you to upload to LinkedIn.

## 🤖 How It Works

Linkupost uses a sophisticated multi-step prompt chain with the Google Gemini API to ensure the highest quality output for each component of your post.

1.  **Summarize**: First, the powerful `gemini-2.5-pro` model summarizes the user's input text, focusing on the key takeaways for a professional audience.
2.  **Generate Infographic Text**: The summary is then used to generate the core text for the infographic—a single viral title and 2-3 key bullet points.
3.  **Proofread & Refine**: A second, dedicated AI call acts as an expert proofreader. It scrutinizes the infographic text, corrects any potential errors in grammar or spelling, and refines the vocabulary.
4.  **Create Infographic**: The 100% corrected text is passed to the `gemini-2.5-flash-image` model with strict instructions to create a visually appealing infographic using the text *verbatim*.
5.  **Write Viral Caption**: Finally, `gemini-2.5-pro` is prompted again to write a high-impact LinkedIn caption based on the original summary, following a proven marketing framework.
6.  **Display**: The final infographic and caption are presented to the user, ready to be shared.

## 🛠️ Tech Stack

-   **Frontend**: React, TypeScript
-   **AI**: Google Gemini API (`@google/genai`)
    -   `gemini-2.5-pro` for advanced text generation and reasoning.
    -   `gemini-2.5-flash-image` for image generation.
-   **Styling**: Tailwind CSS
-   **Icons**: Font Awesome

## 🚀 Getting Started: Running Locally

Follow these steps to set up and run the project on your local machine.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   `npm` or a compatible package manager
-   A **Google Gemini API Key**. You can get one from [Google AI Studio](https://aistudio.google.com/app/apikey).

### 1. Clone the Repository

Clone this repository to your local machine:

```bash
git clone https://github.com/your-username/linkupost.git
cd linkupost
```

### 2. Install Dependencies

Install the necessary project dependencies:

```bash
npm install
```
*(Note: As this project uses CDN links in `index.html`, this step is for setting up a development server like Vite, which is the recommended approach.)*

### 3. Set Up Your API Key

1.  Create a new file named `.env` in the root of your project directory.
2.  Add your Google Gemini API key to this file:

    ```
    VITE_API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```

    *Replace `YOUR_GEMINI_API_KEY_HERE` with your actual key.*

### 4. Configure the Project for Local Development

To run this project with a local development server like Vite, you'll need to make a few adjustments.

1.  **Install Vite:**
    ```bash
    npm install --save-dev vite @vitejs/plugin-react
    ```
2.  **Create `vite.config.ts`:**
    In the root directory, create a `vite.config.ts` file with the following content:
    ```ts
    import { defineConfig } from 'vite';
    import react from '@vitejs/plugin-react';

    export default defineConfig({
      plugins: [react()],
      define: {
        'process.env': process.env
      }
    });
    ```
3.  **Update `index.html`:**
    Remove the `type="importmap"` script from `index.html` as Vite will handle dependencies.
4.  **Update `geminiService.ts`:**
    Ensure the API key is read from `process.env`. The current code is already set up for this.

### 5. Run the Development Server

Start the application:

```bash
npm run dev
```

Vite will start the development server, and you can view the application by navigating to the URL provided in your terminal (usually `http://localhost:5173`).

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
