// Perchance Image Generator — Spindle Frontend Module
// Registers a drawer tab on the landing page containing the Perchance
// AI text-to-image generator in a host-managed sandbox frame.

export default function (ctx) {
  // ── SVG icon: a small image/brush symbol ──────────────────────────────────
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
    <path d="M2 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4zm2 0v8h12V4H4zm1.5 6.5 2.5-3 2 2.5 2.5-3.5L15 10.5H5.5z"/>
    <rect x="3" y="15" width="14" height="1.5" rx=".75" opacity=".5"/>
  </svg>`;

  // ── Register the drawer tab ───────────────────────────────────────────────
  const tab = ctx.ui.registerDrawerTab({
    id: "perchance_tab",
    title: "Image Generator",
    shortName: "Image Gen",
    description: "Generate AI images with Perchance text-to-image",
    keywords: ["image", "generate", "art", "perchance", "txt2img", "draw"],
    headerTitle: "Image Generator",
    iconSvg,
  });

  // ── Build the tab content ─────────────────────────────────────────────────
  const wrapper = document.createElement("div");
  wrapper.style.cssText = `
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    overflow: hidden;
  `;

  // Instructional note at the top
  const note = document.createElement("p");
  note.style.cssText = `
    margin: 0 0 8px 0;
    padding: 8px 12px;
    font-size: 12px;
    color: var(--lumiverse-text-dim);
    background: var(--lumiverse-fill-subtle);
    border-bottom: 1px solid var(--lumiverse-border);
    flex-shrink: 0;
  `;
  note.textContent = "Perchance AI Text-to-Image Generator";
  wrapper.appendChild(note);

  // Container for the sandbox frame
  const frameContainer = document.createElement("div");
  frameContainer.style.cssText = `
    flex: 1;
    overflow: hidden;
    position: relative;
  `;
  wrapper.appendChild(frameContainer);

  // ── Create a host-managed sandbox frame ──────────────────────────────────
  // We use createSandboxFrame with an inner iframe pointing to Perchance.
  // The outer sandbox frame isolates the scripts; the inner iframe loads the
  // actual page. We request resize to fill the available space.
  const frame = ctx.dom.createSandboxFrame({
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            html, body { width: 100%; height: 100%; overflow: hidden; background: #111; }
            iframe {
              width: 100%;
              height: 100%;
              border: none;
              display: block;
            }
          </style>
        </head>
        <body>
          <iframe
            src="https://null.perchance.org/ai-text-to-image-generator"
            allow="clipboard-write"
            loading="lazy"
          ></iframe>
          <script>
            // Ask the host to give us as much vertical space as possible
            window.spindleSandbox.requestResize(window.innerHeight || 700);
            window.addEventListener('resize', () => {
              window.spindleSandbox.requestResize(window.innerHeight || 700);
            });
          </script>
        </body>
      </html>
    `,
    minHeight: 600,
  });

  // Stretch the sandbox frame element to fill its container
  frame.element.style.cssText = `
    width: 100%;
    height: 100%;
    border: none;
    display: block;
  `;

  frameContainer.appendChild(frame.element);

  // Mount the whole wrapper into the tab root
  tab.root.appendChild(wrapper);

  // ── Cleanup on extension disable ─────────────────────────────────────────
  return () => {
    tab.destroy();
  };
}
