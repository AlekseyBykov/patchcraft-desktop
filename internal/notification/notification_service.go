// notification_service.go
package notification

import (
	"changeme/internal/clients"
	"changeme/internal/email"
	"fmt"
)

type NotificationService struct {
	jiraClient      *clients.JiraClient
	letterRenderer  *AppPatchLetterRenderer
	messageRenderer *AppPatchMessageRenderer
	mailSender      *email.SMTPSender
	matrixSender    *clients.MatrixSender
}

func NewNotificationService(
	jiraClient *clients.JiraClient,
	letterRenderer *AppPatchLetterRenderer,
	messageRenderer *AppPatchMessageRenderer,
	mailSender *email.SMTPSender,
	matrixSender *clients.MatrixSender,
) *NotificationService {

	return &NotificationService{
		jiraClient:      jiraClient,
		letterRenderer:  letterRenderer,
		messageRenderer: messageRenderer,
		mailSender:      mailSender,
		matrixSender:    matrixSender,
	}
}

func (s *NotificationService) PreviewPatchLetter(version string) (string, error) {
	urls := BuildPatchUrls(version)

	issues := s.jiraClient.LoadIssues(version)

	data := AppPatchLetterData{
		Ver:      version,
		PatchUrl: urls.PatchUrl,
		SqlUrl:   urls.SqlUrl,
		Issues:   issues,
	}

	return s.letterRenderer.Render(data)
}

func (s *NotificationService) PreviewPatchMessage(version string) (string, error) {
	fmt.Println("PreviewPatchMessage called")
	return s.messageRenderer.Render(version)
}

func (s *NotificationService) SendPatchLetter(version string) error {
	html, err := s.PreviewPatchLetter(version)
	if err != nil {
		return err
	}

	subject := "Патч " + version

	return s.mailSender.Send(subject, html)
}

func (s *NotificationService) SendPatchMessage(message string) error {
	return s.matrixSender.SendAppPatch(message)
}

func (s *NotificationService) SendMicroPatchMessage(message string) error {
	return s.matrixSender.SendMicroPatch(message)
}
