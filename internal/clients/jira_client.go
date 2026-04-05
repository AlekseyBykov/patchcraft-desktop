// jira_client.go
package clients

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"

	"changeme/internal/config"
	"changeme/internal/domain"
)

type JiraClient struct {
	baseURL string
	auth    string
	client  *http.Client
}

func NewJiraClient(cfg *config.Config) *JiraClient {
	raw := cfg.Jira.Auth.Username + ":" + cfg.Jira.Auth.Password

	auth := "Basic " + base64.StdEncoding.EncodeToString([]byte(raw))

	return &JiraClient{
		baseURL: cfg.Jira.BaseURL,
		auth:    auth,
		client:  &http.Client{},
	}
}

func (c *JiraClient) LoadIssues(version string) []domain.JiraIssue {
	jql := url.QueryEscape(
		fmt.Sprintf(`project = PROJ AND fixVersion = "%s"`, version),
	)

	fields := url.QueryEscape("key,summary,status")

	url := fmt.Sprintf(
		"%s/rest/api/2/search?jql=%s&fields=%s",
		c.baseURL,
		jql,
		fields,
	)

	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		return []domain.JiraIssue{}
	}

	req.Header.Set("Authorization", c.auth)
	req.Header.Set("Content-Type", "application/json")

	resp, err := c.client.Do(req)
	if err != nil {
		return []domain.JiraIssue{}
	}

	defer resp.Body.Close()

	var search jiraSearchResponse

	err = json.NewDecoder(resp.Body).Decode(&search)
	if err != nil {
		return []domain.JiraIssue{}
	}

	var result []domain.JiraIssue

	for _, issue := range search.Issues {
		result = append(result, domain.JiraIssue{
			Key:     issue.Key,
			Summary: issue.Fields.Summary,
		})
	}

	return result
}
