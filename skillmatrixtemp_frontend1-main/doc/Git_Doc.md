# Git Commands Documentation for Bitbucket

## Table of Contents

- [Forking a Repository](#forking-a-repository)
- [Cloning a Forked Repository](#cloning-a-forked-repository)
- [Setting Upstream and Origin](#setting-upstream-and-origin)
- [Fetching All Branches from Upstream](#fetching-all-branches-from-upstream)
- [Committing Changes](#committing-changes)
- [Pushing Changes to Origin](#pushing-changes-to-origin)
- [Pulling Changes from Upstream](#pulling-changes-from-upstream)
- [Switching Branches](#switching-branches)
- [Creating a New Branch in Origin from Upstream](#creating-a-new-branch-in-origin-from-upstream)
- [Sending a Pull Request](#sending-a-pull-request)
- [Stashing Changes](#stashing-changes)
- [Applying Stashed Changes](#applying-stashed-changes)
- [Deleting a Branch](#deleting-a-branch)
- [Reverting a Commit](#reverting-a-commit)
- [Squashing Commits](#squashing-commits)

## Forking a Repository

To fork a repository on Bitbucket:

1. Navigate to the repository on Bitbucket.
2. Click on the **Fork** button in the top-right corner.
3. Choose where to fork the repository (to your personal account or to a workspace).

## Cloning a Forked Repository

To clone a forked repository from Bitbucket to your local machine:

1. Open your terminal or command prompt.
2. Run the following command:
   ```bash
   git clone https://bitbucket.org/your-username/repository-name.git
   ```
3. Change into the repository directory:
   ```bash
   cd repository-name
   ```

## Setting Upstream and Origin

After cloning, set the upstream repository (original repository) and origin (your forked repository):

1. Add the upstream repository:
   ```bash
   git remote add upstream https://bitbucket.org/original-owner/repository-name.git
   ```
2. Verify the remote repositories:
   ```bash
   git remote -v
   ```

## Fetching All Branches from Upstream

To fetch all branches from the upstream repository:

1. Run the fetch command:
   ```bash
   git fetch upstream
   ```

## Committing Changes

To commit changes to your local repository:

1. Stage the changes you want to commit:
   ```bash
   git add .
   ```
2. Commit the staged changes with a message:
   ```bash
   git commit -m "Your commit message"
   ```

## Pushing Changes to Origin

To push your changes from your local repository to your forked repository on Bitbucket:

1. Push your changes to the branch:
   ```bash
   git push origin branch-name
   ```

## Pulling Changes from Upstream

To pull changes from the upstream repository into your local repository:

1. Pull the changes from upstream:
   ```bash
   git pull upstream branch-name
   ```

## Switching Branches

To switch branches in your local repository:

1. Checkout to the desired branch:
   ```bash
   git checkout branch-name
   ```

## Creating a New Branch in Origin from Upstream

To create a new branch in your forked repository based on a branch from the upstream repository:

1. Create and switch to the new branch:
   ```bash
   git checkout -b new-branch-name upstream/branch-name
   ```
2. Push the new branch to your forked repository:
   ```bash
   git push origin new-branch-name
   ```

## Sending a Pull Request

After pushing your changes to your forked repository, navigate to your repository on Bitbucket:

1. Click on **Create pull request** next to the branch you pushed your changes to.
2. Provide a title, description, and reviewers for your pull request.
3. Click **Create pull request** to submit your changes for review.

## Stashing Changes

To stash changes that you are not ready to commit:

1. Run the stash command:
   ```bash
   git stash
   ```

## Applying Stashed Changes

To apply stashed changes back to your working directory:

1. List your stashes:
   ```bash
   git stash list
   ```
2. Apply a specific stash (replace `stash@{0}` with the desired stash):
   ```bash
   git stash apply stash@{0}
   ```

## Deleting a Branch

To delete a branch locally:

1. Run the delete branch command:
   ```bash
   git branch -d branch-name
   ```

To delete a branch remotely:

1. Run the delete remote branch command:
   ```bash
   git push origin --delete branch-name
   ```

## Reverting a Commit

To revert a commit by creating a new commit that undoes the changes:

1. Run the revert command:
   ```bash
   git revert commit-hash
   ```

## Squashing Commits

To squash multiple commits into a single commit:

1. Start an interactive rebase:
   ```bash
   git rebase -i HEAD~n
   ```
   Replace `n` with the number of commits you want to squash.
2. In the text editor that appears, change `pick` to `squash` (or `s`) for the commits you want to squash.
3. Save and close the editor to complete the rebase.

That covers the essential Git commands for managing forks, cloning repositories, setting remotes, committing changes, syncing with upstream, switching branches, creating pull requests, stashing changes, applying stashed changes, deleting branches, reverting commits, and squashing commits on Bitbucket.
