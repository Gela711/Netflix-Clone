# Netflix Clone – React + Vite

A collaborative Netflix-style frontend project built with **React**, **Vite**, and the **TMDB API**. Each team member is responsible for a specific component, and all changes must be submitted through a GitHub Pull Request targeting `main`.

## Team Responsibilities

Work only on the component assigned to you. Contact the team leader before changing shared project files or another member's component.

| Team member | Assigned component | Task IDs |
|---|---|---|
| Gela Eyu | Header | T-07, T-08 |
| Beti | Banner | T-10, T-11 |
| Yordanos | DisplayRow | T-12 |
| Amare | MovieCard | T-14 |
| Tigistu | SlideShow | T-13 |
| Girum | Footer | T-09 |
| Team Leader | Project setup, shared configuration, app integration, responsiveness, and final styling audit | T-01–T-06, T-15, T-16 |


## 1. Accept the GitHub Invitation

1. Open the GitHub invitation sent by the team leader, or visit GitHub and check your notifications.
2. Accept the invitation to join the repository.
3. Confirm that you can open the Netflix Clone repository while signed in to your GitHub account.

You must accept the invitation before you can push your branch to the shared repository.

## 2. Clone the Repository

Open **VS Code**, then open **Terminal → New Terminal**.

Replace the example URL below with the actual HTTPS URL of this GitHub repository. You can copy the URL from the green **Code** button on GitHub.

```bash
git clone https://github.com/zelalembelay932/Netflix-clone-Group1.git
```

Enter the cloned project folder:

```bash
cd Netflix-clone-Group1
```

> **Note:** The folder name after `cd` must match the folder created by your `git clone` command. If the repository has a different name, use that folder name instead.


## 3. Install Project Dependencies

Run this command from the project root (the folder containing `package.json`):

```bash
npm install
```

This installs the dependencies listed in `package.json`, including the project's React/Vite packages and libraries such as Axios, React Router, Lucide React, React Icons, and Swiper when they are included in the project configuration.

Do not run `npm create vite` or create a second React project inside this repository. The team is working on one shared project.

## 6. Configure the Environment File

The project may use a TMDB API key for movie data.

1. Look for a file named `.env.example` in the project root.
2. If it exists, create your own local `.env` file by copying it.

**Windows PowerShell:**

```bash
cp .env.example .env
```

3. Open `.env` and enter the TMDB API key provided or approved for development by the team leader. The variable name used by this project is:

```env
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
```

4. Save the file.

If `.env.example` is not present, ask the team leader for the required environment-variable name and setup instructions instead of making up a configuration.

> **Security:** Never commit or push your `.env` file or share API credentials in a public commit. The actual `.env` file should be ignored by Git. Variables prefixed with `VITE_` are included in browser-side code and are visible to users, so do not put private secrets in them.

## 7. Run the Development Server

Start the local React development server:

```bash
npm run dev
```

Vite will display a local address, commonly:

```text
http://localhost:5173/
```

Open the address shown in your terminal in your browser. Keep the terminal running while you work. To stop the server, press `Ctrl + C` in the terminal.

Before editing, make sure the existing application starts successfully.

## 8. Create Your Own Branch


Create a separate branch for your assigned component. Use the matching branch name below:

| Team member | Branch name |
|---|---|
| Gela Eyu | `feature/header-gela or eyu` |
| Beti | `feature/banner-beti` |
| Yordanos | `feature/display-row-yordanos` |
| Amare | `feature/movie-card-amare` |
| Tigistu | `feature/slideshow-tigistu` |
| Girum | `feature/footer-girum` |

For example, Gela should run:

```bash
git switch -c header-gela
```

Beti should run:

```bash
git switch -c banner-beti
```

Use only the branch assigned to you. The name used in `git switch -c` must be exactly the same name used later when pushing.

Check your current branch:

```bash
git branch
```

The branch with `*` beside it is the branch you are currently using.

## 9. Develop and Test Your Component

1. Work only on your assigned component and its component-specific CSS Module or assets.
2. Follow the folder structure and component interface agreed with the team leader.
3. Reuse the shared API configuration and request URLs when your component needs TMDB data. Do not create a separate Axios configuration without discussing it with the team leader.
4. Do not edit another member's component or shared files such as `App.jsx`, `main.jsx`, `index.css`, `MovieInstance.js`, and `requestUrls.js` unless the team leader asks you to.
5. Run the application and test your changes in the browser.
6. Check the browser console and terminal for errors.

Before committing, inspect the files you changed:

```bash
git status
```

Make sure you have not accidentally included `.env`, `node_modules`, build output, or unrelated changes.

## 10. Commit and Push Your Changes

When your component is ready, stage your changes:

```bash
git add .
```

Check what is staged:

```bash
git status
```

Commit with a clear message. For example:

```bash
git commit -m "Describe your changes comment"
```

Push your own branch to GitHub. **Use the exact branch name you created in Step 8.** For example, 
```bash
git push -u origin BranchName
```

## 11. Open a Pull Request

After pushing your branch:

1. Open the repository on GitHub.
2. Select **Compare & pull request** if GitHub displays it, or open **Pull requests → New pull request**.
3. Set the **base** branch to `main`.
4. Set the **compare** branch to your feature branch.
5. Add a clear title, such as `Build Header component`.
6. Describe what you implemented and how you tested it.
7. Create the Pull Request.
8. Notify the team leader and wait for review.

The team leader will review the changes, request corrections if needed, and merge the Pull Request into `main` after approval.

**Important:** Creating a Pull Request does not mean the work has been merged. Do not delete your branch or start unrelated work until the team leader confirms the next step.

## 12. Update Your Branch with the Latest Main

Other team members may merge their work while you are developing. Before continuing or opening your Pull Request, update your feature branch with the latest `main`.

First, save or commit your current work. Then run:

```bash
git fetch origin
git switch main
git pull origin main
git switch YOUR_FEATURE_BRANCH
git merge main
```

Replace `YOUR_FEATURE_BRANCH` with your actual branch name, for example:

```bash
git switch BranchName
```

If Git reports merge conflicts, do not guess or delete another developer's work. Ask the team leader for help, resolve the conflicts carefully, then test the application before pushing again.

After successfully merging the latest `main` into your feature branch, push it:

```bash
git push
```

## Useful Git Commands

| Command | Purpose |
|---|---|
| `git status` | Check changed and staged files |
| `git branch` | List local branches and identify the current branch |
| `git switch main` | Switch to the main branch |
| `git switch YOUR_BRANCH` | Switch to your feature branch |
| `git pull origin main` | Download and merge the latest `main` into the current branch |
| `git fetch origin` | Download information about remote branches without merging |
| `git add .` | Stage changes in the current project folder |
| `git commit -m "message"` | Create a commit |
| `git push` | Push commits to the configured remote branch |
| `git log --oneline -5` | Show the five most recent commits |

## Common Problems

### `git` or `npm` is not recognized

Git or Node.js may not be installed correctly, or the terminal may not have refreshed its PATH. Install the software, close and reopen VS Code, and check the version commands again.

### Permission denied when pushing

Check that you accepted the GitHub invitation and that VS Code/Git is authenticated with the GitHub account that has repository access. Contact the team leader if access is still denied.

### `npm install` fails

Confirm that you are in the project root (the folder containing `package.json`), check your internet connection, and read the error message. Share the full error with the team leader if it continues.

### The branch already exists

If you already created the branch, switch to it instead of creating it again:

```bash
git switch YOUR_FEATURE_BRANCH
```

### Git says there is nothing to commit

Run `git status` and confirm that you saved your files and are on the correct feature branch.

### A merge conflict appears

Stop and carefully review the conflicting files. Do not overwrite another member's changes. Ask the team leader for help if you are unsure how to resolve the conflict.

## Team Rules

- **Never push directly to `main`.**
- Each member must use their assigned feature branch.
- All changes must be submitted through a Pull Request targeting `main`.
- Wait for the team leader's review and approval before merging.
- Work only on your assigned component unless the team leader approves other changes.
- Do not create a second Vite project inside this repository.
- Do not commit `.env`, API credentials, `node_modules`, or generated build files.
- Do not add, remove, or upgrade shared dependencies without discussing it with the team leader.
- Test your component before opening a Pull Request.
- Communicate early if you are blocked or encounter a merge conflict.

## Final Reminder

**Clone → Install → Configure → Run → Create your branch → Develop → Test → Commit → Push → Open a Pull Request → Wait for review.**

Thank you for contributing to the Netflix Clone project!
