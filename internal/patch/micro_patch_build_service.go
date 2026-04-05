package patch

import (
	"fmt"
	"os"
	"path/filepath"
)

type MicroPatchBuildResult struct {
	FullVersion string `json:"fullVersion"`
	FileName    string `json:"fileName"`
	Report      string `json:"report"`
	DownloadID  string `json:"downloadId"`
}

type MicroPatchBuildService struct {
	workDir string
}

func NewMicroPatchBuildService(workDir string) *MicroPatchBuildService {
	return &MicroPatchBuildService{
		workDir: workDir,
	}
}

func (s *MicroPatchBuildService) Build(
	templateZip string,
	appVersion string,
	finalVersion string,
	buildDateTime string,
	coreVersion string,
) (*MicroPatchBuildResult, error) {

	err := os.MkdirAll(s.workDir, 0755)
	if err != nil {
		return nil, err
	}

	zipName := finalVersion + ".zip"

	outputZip := filepath.Join(s.workDir, zipName)

	patcher := &MicroZipPatcher{}

	err = patcher.Patch(
		templateZip,
		outputZip,
		appVersion,
		buildDateTime,
		coreVersion,
		finalVersion,
	)

	if err != nil {
		return nil, err
	}

	report := fmt.Sprintf(`
Микропатч сформирован

Версия приклада: %s
Итоговая версия: %s
Core version: %s
Дата сборки: %s

ZIP: %s
`,
		appVersion,
		finalVersion,
		coreVersion,
		buildDateTime,
		zipName,
	)

	return &MicroPatchBuildResult{
		FullVersion: finalVersion,
		FileName:    zipName,
		Report:      report,
		DownloadID:  zipName,
	}, nil
}
