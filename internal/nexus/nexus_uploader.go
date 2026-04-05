package nexus

import (
	"bytes"
	"crypto/tls"
	"encoding/base64"
	"fmt"
	"io"
	"net/http"
)

type NexusUploader struct {
	BaseURL    string
	Repository string
	Username   string
	Password   string
}

func NewNexusUploader(baseURL, repo, user, pass string) *NexusUploader {
	return &NexusUploader{
		BaseURL:    baseURL,
		Repository: repo,
		Username:   user,
		Password:   pass,
	}
}

func (n *NexusUploader) Upload(
	group string,
	artifact string,
	version string,
	fileName string,
	data []byte,
) error {

	url := fmt.Sprintf(
		"%s/content/repositories/%s/%s/%s/%s/%s-%s.zip",
		n.BaseURL,
		n.Repository,
		group,
		artifact,
		version,
		artifact,
		version,
	)

	req, err := http.NewRequest("PUT", url, bytes.NewReader(data))
	if err != nil {
		return err
	}

	req.Header.Set("Content-Type", "application/zip")
	req.Header.Set("Authorization", n.basicAuth())

	client := &http.Client{
		Transport: &http.Transport{
			TLSClientConfig: &tls.Config{InsecureSkipVerify: true},
		},
	}

	resp, err := client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	body, _ := io.ReadAll(resp.Body)

	if resp.StatusCode >= 300 {
		return fmt.Errorf("Nexus error: %s\n%s", resp.Status, string(body))
	}

	return nil
}
func (n *NexusUploader) BuildURL(
	group string,
	artifact string,
	version string,
) string {

	return fmt.Sprintf(
		"%s/content/repositories/%s/%s/%s/%s/%s-%s.zip",
		n.BaseURL,
		n.Repository,
		group,
		artifact,
		version,
		artifact,
		version,
	)
}

func (n *NexusUploader) basicAuth() string {
	raw := n.Username + ":" + n.Password
	return "Basic " + base64.StdEncoding.EncodeToString([]byte(raw))
}
