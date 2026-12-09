# Sheher Yar: Personal Portfolio

**Live website:** not deployed yet. I will add the GitHub Pages link here.

My single-page portfolio. It covers my work in AI teaching, curriculum design and AI projects, and it works on phones and desktops.

## Technologies

- HTML
- Tailwind CSS 4 (browser CDN)
- daisyUI 5 (CDN) with my own colour theme
- Google Fonts

There is no custom JavaScript and no build step.

## Run it with Live Server

1. Open the `personal-site` folder in VS Code.
2. Install the **Live Server** extension if you don't have it.
3. Right-click `index.html` and choose **Open with Live Server**.

## One daisyUI component I inspected: the button

I inspected the "View my projects" button, which has the classes `btn btn-primary btn-lg`.

- **Layout:** Its computed display is `flex`. `align-items: center` and `justify-content: center` put the text in the middle, and there is a 6px `gap` for buttons that also have an icon.
- **Size and spacing:** It has 20px padding on the left and right and none on the top and bottom. Its height is fixed at 48px instead, which comes from the `--size` variable set by `btn-lg`.
- **Corners:** The 8px border radius comes from my `--radius-field` variable.
- **Colours:** `btn-primary` sets `--btn-color` to my `--color-primary`, so the background is `#8FA8FF`. The text uses `--color-primary-content`, which is `#0B1220`. If I change my theme, the button changes too.
- **Hover and focus:** The background gets slightly darker on hover, over 0.2 seconds. When I reach it with Tab, it shows the 3px cyan outline I set for all links.
