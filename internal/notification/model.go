// model.go
package notification

import "changeme/internal/domain"

type PatchUrls struct {
	PatchUrl string
	SqlUrl   string
}

type AppPatchLetterData struct {
	Ver      string
	PatchUrl string
	SqlUrl   string
	Issues   []domain.JiraIssue
}
