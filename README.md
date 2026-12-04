# Experiment 04 - GitHub Pages Deployment

**Course:** Full Stack Development Using MERN (25D51107) - JNTUA, R25 Regulations

## 1. Aim
To build a static website and deploy it on GitHub Pages using Git.

## 2. Technologies Used
HTML5, CSS3, JavaScript, Git, GitHub, GitHub Pages

## 3. Software Requirements
- Git (https://git-scm.com/downloads)
- A free GitHub account (https://github.com)
- A modern web browser
(Installation links: see `INSTALLATION_GUIDE.md` at the root of this ZIP. Install only what is listed here.)

## 4. Project Folder Explanation
```
index.html  - the website
style.css   - styles (with dark mode)
script.js   - behaviour
.nojekyll   - tells GitHub Pages to serve files as-is
.gitignore  - files Git should ignore
```

## 5. Environment Configuration
No environment variables are needed.

## 6. Installation Steps and Dependency Installation
No dependencies to install. First-time Git setup:
```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## 7. Execution Commands
Test locally by opening `index.html`. Then deploy:
1. Create an empty public repository on GitHub, e.g. `lab-portfolio` (no README).
2. In this folder run:
```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/lab-portfolio.git
git push -u origin main
```
3. On GitHub: **Settings -> Pages -> Build and deployment -> Source: Deploy from a branch -> Branch: main, folder `/ (root)` -> Save**.
4. Wait 1-2 minutes and refresh the Pages settings to see the live URL.
5. To update the site later: `git add . && git commit -m "update" && git push`.

## 8. Browser URL / Output Location
Local: `index.html`. Live: `https://<your-username>.github.io/lab-portfolio/`

## 9. Sample Input and Expected Output
Input: type a name and press **Greet**.
Output: 'Welcome, <name>!'. Dark-mode choice is remembered.

## 10. Possible Errors and Troubleshooting
- `git` not recognised -> install Git and reopen the terminal.
- Push asks for password -> use a GitHub Personal Access Token or GitHub Desktop sign-in.
- 404 on the live URL -> confirm Pages is set to branch `main` and wait a few minutes.
- CSS missing online -> file names are case-sensitive (`style.css`).

## 11. Result
The static site was pushed to GitHub and published through GitHub Pages.
