package patch

import (
	"os/exec"
	"path/filepath"
	"strings"
)

type ImpactService struct {
	repoDir string
}

func NewImpactService(repoDir string) *ImpactService {
	return &ImpactService{
		repoDir: repoDir,
	}
}

func (s *ImpactService) getFilesFromCommit(commit string) ([]string, error) {
	cmd := exec.Command("git", "show", "--name-only", "--pretty=", commit)
	cmd.Dir = s.repoDir

	out, err := cmd.Output()
	if err != nil {
		return nil, err
	}

	lines := strings.Split(string(out), "\n")

	var files []string
	for _, l := range lines {
		l = strings.TrimSpace(l)
		if l != "" {
			files = append(files, filepath.Join(s.repoDir, l))
		}
	}

	return files, nil
}

func (s *ImpactService) AnalyzeByCommits(commits []string) ([]string, error) {
	fileSet := make(map[string]struct{})

	for _, c := range commits {
		files, err := s.getFilesFromCommit(strings.TrimSpace(c))
		if err != nil {
			return nil, err
		}

		for _, f := range files {
			fileSet[f] = struct{}{}
		}
	}

	var allFiles []string
	for f := range fileSet {
		allFiles = append(allFiles, f)
	}

	return s.Analyze(allFiles), nil
}

func (s *ImpactService) Analyze(files []string) []string {
	resultMap := make(map[string]struct{})

	for _, f := range files {
		f = strings.TrimSpace(f)

		var target string

		switch {
		case strings.Contains(f, "module_1"):
			target = "[JAR] patch/module_1/module_1.jar"

		case strings.Contains(f, "module_2"):
			target = "[JAR] patch/module_2/module_2.jar"

		case strings.Contains(f, "proj/descriptors"):
			target = "[FILE] " + mapDocsPath(f)

		default:
			target = "[?] " + f
		}

		// кладем в map (убираем дубли)
		resultMap[target] = struct{}{}
	}

	// превращаем обратно в slice
	var result []string
	for k := range resultMap {
		result = append(result, k)
	}

	return result
}

func mapDocsPath(src string) string {
	src = strings.ReplaceAll(src, "\\", "/")

	if !strings.Contains(src, "proj/descriptors") {
		return src
	}

	parts := strings.Split(src, "proj/descriptors/")
	if len(parts) < 2 {
		return src
	}

	path := parts[1]

	segments := strings.Split(path, "/")
	if len(segments) < 2 {
		return src
	}

	rawService := segments[0]

	rawService = strings.TrimPrefix(rawService, "prefix.")

	baseService := rawService
	if strings.Contains(rawService, "-") {
		baseService = strings.Split(rawService, "-")[0]
	}

	service := strings.ToUpper(baseService)

	rest := strings.Join(segments[2:], "/")

	return "patch/ui/services/" + service + "/" + rest
}
