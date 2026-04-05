package notification

import (
	"bytes"
	"text/template"
)

type MicroTaskMessageData struct {
	ZipName            string
	Issues             []string
	IncludeSqlStep     bool
	InstallTargetLabel string
	JiraURL            string
}

type MicroTaskMessageRenderer struct {
	tpl *template.Template
}

func NewMicroTaskMessageRenderer() (*MicroTaskMessageRenderer, error) {
	tpl, err := template.ParseFiles("templates/micro_by_task_message.txt")
	if err != nil {
		return nil, err
	}

	return &MicroTaskMessageRenderer{tpl: tpl}, nil
}

func (r *MicroTaskMessageRenderer) Render(data MicroTaskMessageData) (string, error) {
	var buf bytes.Buffer

	err := r.tpl.Execute(&buf, data)
	if err != nil {
		return "", err
	}

	return buf.String(), nil
}
