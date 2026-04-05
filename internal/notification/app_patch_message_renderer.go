// app_patch_message_renderer.go
package notification

import (
	"bytes"
	"text/template"
)

type AppPatchMessageRenderer struct {
	tpl *template.Template
}

func NewAppPatchMessageRenderer() (*AppPatchMessageRenderer, error) {
	tpl, err := template.ParseFiles("templates/app_patch_message.txt")
	if err != nil {
		return nil, err
	}

	return &AppPatchMessageRenderer{tpl: tpl}, nil
}

func (r *AppPatchMessageRenderer) Render(version string) (string, error) {
	var buf bytes.Buffer

	data := map[string]string{
		"version": version,
	}

	err := r.tpl.Execute(&buf, data)
	if err != nil {
		return "", err
	}

	return buf.String(), nil
}
