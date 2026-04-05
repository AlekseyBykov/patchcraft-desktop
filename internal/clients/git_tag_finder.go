// git_tag_finder.go
package clients

import (
	"changeme/internal/version"
	"os/exec"
	"strings"
)

type GitTagFinder struct {
	repoDir string
}

func NewGitTagFinder(repoDir string) *GitTagFinder {
	return &GitTagFinder{
		repoDir: repoDir,
	}
}

func (g *GitTagFinder) getAllTags() []string {
	cmd := exec.Command("git", "tag")
	cmd.Dir = g.repoDir

	out, err := cmd.Output()
	if err != nil {
		return nil
	}

	lines := strings.Split(string(out), "\n")

	var tags []string

	for _, l := range lines {
		tag := strings.TrimSpace(l)
		if tag != "" {
			tags = append(tags, tag)
		}
	}

	return tags
}

func (g *GitTagFinder) FindFirstFix(base string) string {
	prefix := base + "_fix"

	for _, t := range g.getAllTags() {
		if strings.HasPrefix(t, prefix) {
			return t
		}
	}

	return ""
}

func (g *GitTagFinder) FindLatestFix(base string) string {
	prefix := base + "_fix"

	maxFix := -1
	var latest string

	for _, t := range g.getAllTags() {
		if strings.HasPrefix(t, prefix) {

			n := version.ExtractFixNumber(t)

			if n > maxFix {
				maxFix = n
				latest = t
			}
		}
	}

	return latest
}
