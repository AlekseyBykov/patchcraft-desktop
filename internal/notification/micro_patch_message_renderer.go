package notification

import (
	"bytes"
	"text/template"
)

type MicroPatchMessageRenderer struct {
	tpl *template.Template
}

func NewMicroPatchMessageRenderer() (*MicroPatchMessageRenderer, error) {
	tpl, err := template.ParseFiles("templates/micro_patch_message.txt")
	if err != nil {
		return nil, err
	}

	return &MicroPatchMessageRenderer{tpl: tpl}, nil
}

func (r *MicroPatchMessageRenderer) Render(data MicroPatchMessageData) (string, error) {
	var buf bytes.Buffer

	err := r.tpl.Execute(&buf, data)
	if err != nil {
		return "", err
	}

	return buf.String(), nil
}
