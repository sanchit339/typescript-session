# Switch to the target branch
git checkout main
 
# Get the specific files from the source branch
git checkout feature-branch -- file1.txt file2.txt
 
# Stage the files
git add file1.txt file2.txt
 
# Commit the changes
git commit -m "Moved file1.txt and file2.txt from feature-branch to main"
 
# Push the changes to the remote repository
git push origin main