package patch

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

type MicroTaskBuildResult struct {
	FullVersion string `json:"fullVersion"`
	FileName    string `json:"fileName"`
	Report      string `json:"report"`
	DownloadID  string `json:"downloadId"`
}

type MicroTaskBuildService struct {
	workDir string
}

func NewMicroTaskBuildService(workDir string) *MicroTaskBuildService {
	return &MicroTaskBuildService{workDir: workDir}
}

func (s *MicroTaskBuildService) Build(
	templateZip string,
	appVersion string,
	issues []string,
	buildDateTime string,
	coreVersion string,
) (*MicroTaskBuildResult, error) {

	err := os.MkdirAll(s.workDir, 0755)
	if err != nil {
		return nil, err
	}

	suffix := strings.Join(issues, "_")
	fullVersion := appVersion + "_" + suffix
	zipName := "patch_" + fullVersion + ".zip"

	outputZip := filepath.Join(s.workDir, zipName)

	patcher := &MicroZipPatcher{}

	err = patcher.Patch(
		templateZip,
		outputZip,
		fullVersion,
		buildDateTime,
		coreVersion,
		"",
	)
	if err != nil {
		return nil, err
	}

	formatted := FormatDateTime(buildDateTime)

	report := fmt.Sprintf(`
Микро по задаче сформирован

Итоговая версия: %s
ZIP: %s

Дата/время: %s
Core: %s
`, fullVersion, zipName, formatted, coreVersion)

	return &MicroTaskBuildResult{
		FullVersion: fullVersion,
		FileName:    zipName,
		Report:      report,
		DownloadID:  zipName,
	}, nil
}
