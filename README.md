# Eman Khalil — Portfolio

Bilingual (English / Arabic) React + Vite portfolio with a creative gradient visual identity.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. Run `npm install`, then `npm run dev`.
4. Open the local URL shown by Vite (usually http://localhost:5173).

## Personal details already added
- Email: `eman.jehad.khalil06@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/eman-khalil-7778443a1/`
- GitHub: `https://github.com/Emankhalil06`

## Profile photo
Your supplied portrait is included at `public/profile.webp` and displayed as-is. The image file is not retouched or altered.

## Replace your photo later
Copy your portrait to `public/profile.jpg`. In `src/main.jsx`, find the `photo-placeholder` div in the hero section and replace its contents with:
```jsx
<img className="profile-photo" src="/profile.jpg" alt="Eman Khalil" />
```
Add this CSS:
```css
.profile-photo{width:min(330px,75%);aspect-ratio:.83;object-fit:cover;border-radius:45% 45% 25px 25px;border:8px solid transparent;background:linear-gradient(135deg,#64f2dc,#72a7ff,#a78bfa,#ff7ac8) border-box}
```

## Update it later
- Edit the `content` object near the top of `src/main.jsx` to change text, projects, skills, and certificates.
- Edit the `PROFILE` object to change contact links.
- Add each new project/certificate to both `en` and `ar` so the two languages stay in sync.
- Edit `src/styles.css` to change the design.

## Publish
Run `npm run build`. Deploy the project to Vercel or Netlify. Connecting the GitHub repository enables automatic deployment after future pushes.
