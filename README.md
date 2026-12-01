<div align="center">

  <img src="assets/readme/title-icon.png" width="80" height="80" alt="Title Logo" />

  # Title

  ### A clipboard shelf and companion that lives on the edge of your Windows screen.

  Move your pointer to the edge or press <kbd>Alt</kbd> + <kbd>C</kbd>. Everything you copy is right there, ready to paste, preview, or drag into any app.

  <br/>

  <a href="https://github.com/webshubham259/Title/releases/latest">
    <img src="https://img.shields.io/badge/Download-Title--Setup--0.1.0.exe-8C5E14?style=for-the-badge&logo=windows&logoColor=white" alt="Download Title" />
  </a>
  &nbsp;
  <a href="titlex.netlify.app/">
    <img src="https://img.shields.io/badge/Visit-Website-2E241E?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Visit Website" />
  </a>

</div>

---

## 🖥️ Website Preview

The official home of Title at [titlex.netlify.app](https://titlex.netlify.app/), crafted with a warm vintage desk aesthetic:

<div align="center">
  <img src="assets/readme/website-preview.png" width="100%" alt="Title Official Website" />
</div>

---

## 📦 About Title

**Title** is a calm, unobtrusive Windows desktop utility that gives your clipboard physical shelf space. 

Instead of juggling lost snippets, switching windows, or losing images when you copy something new, Title keeps your recent text, links, code, colors, images, and files docked neatly at your screen edge — ready to drag out the second you need them.

> [!NOTE]
> The Windows installer (`Title-Setup-0.1.0.exe`) isn't code-signed yet, so Windows SmartScreen may display a warning the first time you run it. Choose **More info → Run anyway** to proceed.

---

## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🖥️ The shelf</h3>
      <ul>
        <li>Opens from the <b>left, right or top edge</b> of any display, and remembers that display across restarts. <kbd>Alt</kbd> + <kbd>C</kbd> toggles it (change it in Settings).</li>
        <li>Tune the trigger zone (size, 1–7 px thickness, position), an <b>Open Delay</b> (0–1000 ms), the shelf's height, and where it sits along the edge. Hover opening can be turned off.</li>
        <li>Never takes keyboard focus from the app you're in, so clicking a card pastes straight into it.</li>
        <li>Stays out of fullscreen games, videos and presentations; capture pauses while the PC sleeps or is locked.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>📋 Everything you copy</h3>
      <ul>
        <li><b>Text and rich text</b> (with Paste as plain text), links, images and screenshots, files and folders, color codes as swatches, spreadsheet cells, and code with syntax highlighting in the preview.</li>
        <li><b>Any file, any size.</b> File cards point to the originals, so a 4 GB video is captured as instantly as a text file.</li>
        <li>Copying something again moves it to the top with a <code>×N</code> count.</li>
        <li>Link cards work offline: nothing is fetched from the internet to build them.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🖱️ Drag and drop</h3>
      <ul>
        <li><b>Drag in</b> files, folders, links, text and web images. The shelf opens into a drop zone as your drag reaches the edge.</li>
        <li><b>Drag out</b> any card into any app: files as the originals, images as named image files, text and links as text files.</li>
        <li><b>Stacks</b> hold up to 10 files or images. Drop a card onto another (or onto an open preview) to combine; drag an item to the light on the screen edge, or ungroup, to split.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🔍 Find and organize</h3>
      <ul>
        <li><b>Search</b> across text, file names, link titles and notes, and <b>filter</b> by type, including a dedicated <b>Colors</b> tab.</li>
        <li><b>Notes</b> (up to 120 characters) from the right-click menu. Noted cards are never auto-deleted or cleared.</li>
        <li><b>Pin cards</b> to keep them at the top, in a pinned section for each filter.</li>
        <li>A <b>right-click menu</b> with actions that fit each card, a full-size <b>preview</b> with multi-select, and an emoji picker.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>⏰ Your history, your rules</h3>
      <ul>
        <li>Keep <b>100 to 1000 items</b> (250 by default).</li>
        <li><b>Auto-delete</b> after 1 hour, 6 hours, 24 hours, 7 days, or never; optionally clear unpinned items on restart.</li>
        <li><b>Clear</b> the last hour, 6 hours, 24 hours or everything, for just the type or search you're looking at. Pinned and noted cards stay.</li>
        <li><b>Incognito</b> pauses capture with one click, from Settings or the system tray.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🎨 Make it yours</h3>
      <ul>
        <li><b>31 languages</b>, with right-to-left layouts for Arabic, Hebrew and Persian.</li>
        <li><b>Text size</b> (Small, Normal, Large), four <b>copy indicator</b> styles, and subtle synthesized <b>sound effects</b> you can turn off.</li>
        <li>Settings grouped into <b>Behaviour</b>, <b>Position</b> and <b>Appearance</b>.</li>
        <li>A <b>welcome tour</b> for new users, replayable from the tray anytime.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🗃️ Cards and Preview

- **Context-Aware Right-Click Menu**: Has *Paste*, *Paste as plain text*, *Copy*, *Note*, *Pin*, *Preview*, and *Delete*, plus specialized actions for each card type:
  - **Links**: Open a link or copy it cleanly without tracking parameters (UTM, referral tags).
  - **Colors**: Copy in other formats (**HEX**, **RGB**, **HSL**).
  - **Files**: Show in folder (File Explorer) or copy full path.
  - **Images**: Save directly to Downloads.
- **Offline Link Detection**: Link cards show the site icon and kind of page (e.g. `GitHub · Issue`) with a clean readable title for 400+ popular domains, resolved 100% offline.
- **Frosted-Glass Icons & Hoverable Folders**: Custom frosted-glass file icons; folders reveal their contents on hover; file and image cards include a subtle paper grain texture.
- **Dynamic Stack Views**: An open stack displays an interactive photo grid for pictures and an organized list for files.
- **Adaptive Preview**: Previews scale images to their natural aspect ratio and list exact HEX, RGB, and HSL values for instant copying.
- **Return to Position**: When the shelf reopens at the top of the list, a quick-return button smoothly scrolls you back to where you left off.

---

## 🎭 Look and Feel

- **Spring-Physics Motion**: The shelf glides open and closed with natural spring dynamics, and content fades in softly behind the contour.
- **Edge Copy Indicator**: A refined visual pulse that grows directly out of the screen edge bar whenever you copy.
- **Streamlined Filter Bar**: Redesigned filter navigation with a dedicated emoji picker button and an instant 1-click search clear.
- **Unified Visual Language**: Cohesive icon geometry and smooth interactive states across every hover action.
- **Pin Edge Illumination**: Pinning or unpinning subtly lights up the edge of the shelf where the card docks.
- **Subtle Acoustic Feedback**: A soft, bespoke set of synthesized UI sound effects, and settings reorganized cleanly across both docks.
- **Custom Open Delay**: Configurable 0–1000 ms hover threshold, allowing you to tailor the edge sensitivity to your preferred pace.

---

## 🌐 Languages

Every single string in Title is localized into **31 languages**, complete with native plural rules (*"1 file"*, *"5 files"*) and localized file sizes:

<p align="center">
  <sub>Arabic &bull; Bulgarian &bull; Czech &bull; Danish &bull; German &bull; Greek &bull; English &bull; Spanish &bull; Persian &bull; Finnish &bull; French &bull; Hebrew &bull; Hindi &bull; Croatian &bull; Hungarian &bull; Indonesian &bull; Italian &bull; Japanese &bull; Korean &bull; Malay &bull; Dutch &bull; Norwegian &bull; Polish &bull; Portuguese &bull; Romanian &bull; Russian &bull; Swedish &bull; Thai &bull; Turkish &bull; Ukrainian &bull; Vietnamese &bull; Chinese</sub>
</p>

---

## 🔒 Privacy & Security

Title handles everything you copy, so it is engineered from the ground up to keep your data strictly on your PC:

- **Local Only**: Your clipboard history stays exclusively on your computer. Zero accounts, zero cloud servers, and zero telemetry or usage analytics.
- **Network Use**: Network activity is restricted strictly to checking GitHub for releases (installer build) and opening links you explicitly choose to launch in your browser.
- **Encrypted at Rest**: History is secured with Windows' own native **DPAPI encryption** (via Electron `safeStorage`) and is never written to disk in plain text.
- **Respects Private Copies**: Content flagged by password managers or marked private by the copying application is automatically ignored. Incognito mode pauses capture completely.
- **Never Loses History**: Writes are fully atomic (write to temp, flush, rename). Corrupted files are never overwritten and can be salvaged safely.

| Security Control | Implementation |
| :--- | :--- |
| **Runtime** | Electron 45.1 |
| **Renderer Isolation** | `contextIsolation: true`, `nodeIntegration: false`, sandboxed renderers |
| **Typed IPC** | Every IPC channel and payload is strictly validated and typed |
| **Content Security Policy** | Strict CSP: `connect-src 'self'` prevents arbitrary outbound network calls |
| **External Links** | New browser windows are refused; only verified protocols (`http(s)`, `mailto`, `tel`) open in your default browser |
| **PowerShell** | Executed strictly by absolute path with `execFile` (no shell interpolation) and validated path arguments |

---

<div align="center">
  <sub>Title &bull; Free Windows Clipboard Shelf &bull; <a href="titlex.netlify.app/">Title</a></sub>
</div>
