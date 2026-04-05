// matrix_sender.go
package clients

import (
	"bytes"
	"encoding/json"
	"net/http"

	"changeme/internal/config"
)

type MatrixSender struct {
	appPatchWebhook   string
	microPatchWebhook string
	client            *http.Client
}

func NewMatrixSender(cfg *config.Config) *MatrixSender {
	return &MatrixSender{
		appPatchWebhook:   cfg.Matrix.Webhook.AppPatch,
		microPatchWebhook: cfg.Matrix.Webhook.MicroPatch,
		client:            &http.Client{},
	}
}

func (s *MatrixSender) SendAppPatch(message string) error {
	return s.send(s.appPatchWebhook, message)
}

func (s *MatrixSender) SendMicroPatch(message string) error {
	return s.send(s.microPatchWebhook, message)
}

func (s *MatrixSender) send(url string, message string) error {
	body := map[string]string{
		"text": message,
	}

	jsonBody, _ := json.Marshal(body)

	resp, err := s.client.Post(
		url,
		"application/json",
		bytes.NewBuffer(jsonBody),
	)

	if err != nil {
		return err
	}

	defer resp.Body.Close()

	return nil
}
