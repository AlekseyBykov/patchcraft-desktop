// app_patch_letter_renderer.go
package notification

import (
	"bytes"
	"html/template"
)

type AppPatchLetterRenderer struct {
	tpl *template.Template
}

func NewAppPatchLetterRenderer() (*AppPatchLetterRenderer, error) {
	tpl, err := template.ParseFiles("templates/patch_letter.html")
	if err != nil {
		return nil, err
	}

	return &AppPatchLetterRenderer{tpl: tpl}, nil
}

func (r *AppPatchLetterRenderer) Render(data AppPatchLetterData) (string, error) {
	var buf bytes.Buffer

	err := r.tpl.Execute(&buf, data)
	if err != nil {
		return "", err
	}

	return buf.String(), nil
}
