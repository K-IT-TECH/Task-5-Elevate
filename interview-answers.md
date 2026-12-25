# Interview questions

1. **What is Git and why use it?** A distributed version control system. It records the history of your code, lets you undo changes and lets people work in parallel.
2. **How do you push code to GitHub?** `git add .`, `git commit -m "message"`, then `git push origin main`. The remote is set up by cloning or with `git remote add origin <url>`.
3. **What is GitHub Pages?** GitHub's hosting service for static sites, served directly from a repository.
4. **Static vs dynamic websites?** A static site serves prebuilt files, the same for each request. A dynamic site generates content on a server, often from a database. Static pages can still use JavaScript in the browser.
5. **How do you revert commits?** `git revert <hash>` adds a new commit that undoes an old one, which is safe for shared branches. `git reset` moves the branch back and rewrites history.
6. **What is branching?** A separate line of development, so you can work without affecting `main`. Create one with `git switch -c feature`.
7. **Explain pull requests.** A request to merge one branch into another, where others can review and discuss the changes first.
8. **How to resolve merge conflicts?** Open the conflicted files, edit the sections between `<<<<<<<` and `>>>>>>>`, remove the markers, then `git add` and `git commit`.
9. **How to host a website for free?** GitHub Pages, Netlify, Vercel or Cloudflare Pages have free tiers.
10. **What is continuous deployment?** Every change that passes automated checks is released to production automatically.
