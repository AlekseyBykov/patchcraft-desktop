// git_client.go
package clients

import (
	"fmt"
	"os/exec"
)

type GitClient struct {
	repoDir string
}

func NewGitClient(repoDir string) *GitClient {
	return &GitClient{
		repoDir: repoDir,
	}
}

func (g *GitClient) FetchTags() (string, error) {
	cmd := exec.Command("git", "fetch", "--tags")
	cmd.Dir = g.repoDir

	out, err := cmd.CombinedOutput()

	if err != nil {
		return "", fmt.Errorf("git fetch failed: %v\n%s", err, string(out))
	}

	return string(out), nil
}
