# How to Use Claude to Make Remotion Presentations

## Slide 1 — Title
- type: title
- title: Making Videos with Claude + Remotion
- subtitle: From React Components to YouTube
- author: Jigar Gosar

## Slide 2 — Section Divider
- type: section-divider
- number: 01
- title: What is Remotion?

## Slide 3 — Content
- type: content
- heading: Remotion in 30 Seconds
- items:
  - React components that render as video frames
  - Each frame is a function of time (frame number)
  - spring() and interpolate() for animations
  - Render to MP4, WebM, or GIF via CLI

## Slide 4 — Code
- type: code
- title: The Core Idea
- language: tsx
- code: |
    export const MyVideo = () => {
      const frame = useCurrentFrame();
      const opacity = spring({ frame, fps: 30 });
      return (
        <div style={{ opacity }}>
          Hello from frame {frame}!
        </div>
      );
    };

## Slide 5 — Section Divider
- type: section-divider
- number: 02
- title: Enter Claude

## Slide 6 — Content
- type: content
- heading: Why Claude + Remotion?
- items:
  - Claude writes React — Remotion IS React
  - Describe what you want, get working slides
  - Iterate on animations conversationally
  - Focus on content, not boilerplate

## Slide 7 — Split
- type: split
- left: code
- leftCode: |
    // You say:
    "Add a slide that shows
     bullet points appearing
     one by one with a spring
     animation"
- right: text
- rightHeading: What Happens
- rightText: Claude generates a ContentSlide component with staggered spring() animations, Tailwind styling, and proper Remotion timing — ready to render.

## Slide 8 — Section Divider
- type: section-divider
- number: 03
- title: The Workflow

## Slide 9 — Content
- type: content
- heading: From Idea to YouTube
- items:
  - Write slide content in Markdown
  - Claude generates Remotion components
  - Preview in browser with hot reload
  - Render to MP4 with one command
  - Upload to YouTube

## Slide 10 — Demo (Browser)
- type: demo
- variant: browser
- title: Live Preview
- content: Remotion Player embedded in browser with slide controls

## Slide 11 — Demo (Terminal)
- type: demo
- variant: terminal
- title: Rendering
- commands:
  - $ npx remotion render MyPresentation out/video.mp4
  - Rendering frame 142/450...
  - ✓ Done! out/video.mp4 (12.3MB)

## Slide 12 — Section Divider
- type: section-divider
- number: 04
- title: Tips & Tricks

## Slide 13 — Content
- type: content
- heading: Getting the Best Results
- items:
  - Be specific about animations and timing
  - Use Tailwind classes — Claude knows them well
  - Start simple, iterate on each slide
  - Let Claude handle the Remotion API details

## Slide 14 — Code
- type: code
- title: Pro Tip — Theme as Data
- language: ts
- code: |
    const theme = {
      bg: "#0a0a0a",
      text: "#ffffff",
      accent: "#3b82f6",
      codeBg: "#141414",
    };
    // Switch themes at runtime!
    // Same slides, different look.

## Slide 15 — Title
- type: title
- title: Start Making Videos Like Code
- subtitle: remotion.dev + claude.ai
