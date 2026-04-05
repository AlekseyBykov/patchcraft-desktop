// smtp_sender.go
package email

import (
	"fmt"
	"net/smtp"

	"changeme/internal/config"
)

type SMTPSender struct {
	cfg *config.MailConfig
}

func NewSMTPSender(cfg *config.MailConfig) *SMTPSender {
	return &SMTPSender{cfg: cfg}
}

func (s *SMTPSender) Send(subject string, body string) error {
	addr := fmt.Sprintf("%s:%d", s.cfg.SMTPHost, s.cfg.SMTPPort)

	auth := smtp.PlainAuth(
		"",
		s.cfg.Username,
		s.cfg.Password,
		s.cfg.SMTPHost,
	)

	msg := []byte(
		"From: " + s.cfg.From + "\r\n" +
			"To: " + s.cfg.To + "\r\n" +
			"Subject: " + subject + "\r\n" +
			"MIME-version: 1.0;\r\n" +
			"Content-Type: text/html; charset=\"UTF-8\";\r\n\r\n" +
			body,
	)

	return smtp.SendMail(
		addr,
		auth,
		s.cfg.From,
		[]string{s.cfg.To},
		msg,
	)
}
