// micro_analysis_service.go
package patch

import (
	"changeme/internal/clients"
	"changeme/internal/version"
	"fmt"
)

type MicroPatchAnalysisResult struct {
	NewVersion string
	PatchURL   string
	Report     string
}

type MicroPatchAnalysisService struct {
	tagFinder *clients.GitTagFinder
}

func NewMicroPatchAnalysisService(tagFinder *clients.GitTagFinder) *MicroPatchAnalysisService {
	return &MicroPatchAnalysisService{
		tagFinder: tagFinder,
	}
}

func (s *MicroPatchAnalysisService) Analyze(baseVersion string) (*MicroPatchAnalysisResult, error) {
	baseVersion = version.NormalizeVersion(baseVersion)

	latestFix := s.tagFinder.FindLatestFix(baseVersion)

	usedBase := baseVersion
	var previousTag string
	var newFix int

	if latestFix != "" {

		previousTag = latestFix
		prevFix := version.ExtractFixNumber(previousTag)

		newFix = prevFix + 1

	} else {
		prevBase, err := version.DecrementBaseVersion(baseVersion)
		if err != nil {
			return nil, err
		}

		usedBase = prevBase

		firstFix := s.tagFinder.FindFirstFix(prevBase)

		if firstFix == "" {
			return &MicroPatchAnalysisResult{
				Report: fmt.Sprintf(
					"Не найдено ни одного микро-тега ни для %s ни для %s",
					baseVersion,
					prevBase,
				),
			}, nil
		}

		previousTag = firstFix
		newFix = 1
	}

	newTag := fmt.Sprintf("%s_fix%d", baseVersion, newFix)

	prevURL := buildPatchURL(previousTag)
	newURL := buildPatchURL(newTag)

	report := fmt.Sprintf(
		`Анализ микро:

Запрошенная базовая версия: %s
Используемая база: %s

Найден предыдущий фикс: %s
Новый фикс: %s

URL предыдущего фикса:
%s

URL нового фикса:
%s
`,
		baseVersion,
		usedBase,
		previousTag,
		newTag,
		prevURL,
		newURL,
	)

	return &MicroPatchAnalysisResult{
		NewVersion: newTag,
		PatchURL:   newURL,
		Report:     report,
	}, nil
}

func buildPatchURL(tag string) string {
	return fmt.Sprintf(
		"https://your-jira/patches/%s/m-%s.zip",
		tag,
		tag,
	)
}
