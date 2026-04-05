package patch

import (
	"archive/zip"
	"bytes"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"time"

	"golang.org/x/text/encoding/charmap"
	"golang.org/x/text/transform"
)

type MicroZipPatcher struct{}

func (p *MicroZipPatcher) Patch(
	inputZip string,
	outputZip string,
	appVersion string,
	buildDateTime string,
	coreVersion string,
	finalVersion string,
) error {
	r, err := zip.OpenReader(inputZip)
	if err != nil {
		return err
	}
	defer r.Close()

	outFile, err := os.Create(outputZip)
	if err != nil {
		return err
	}
	defer outFile.Close()

	w := zip.NewWriter(outFile)
	defer w.Close()

	for _, f := range r.File {
		rc, err := f.Open()
		if err != nil {
			return err
		}

		data, err := io.ReadAll(rc)
		rc.Close()
		if err != nil {
			return err
		}

		name := f.Name

		if isAltersSQL(name) {
			data, err = processAltersSQL(data, appVersion, finalVersion)
			if err != nil {
				return err
			}
		}

		if isVersionTxt(name) {
			data = processVersionTxt(data, appVersion, buildDateTime, coreVersion)
		} else if isFuncVersion(name) {
			data = processFuncVersion(data, appVersion, buildDateTime)
		}

		header := &zip.FileHeader{
			Name:   name,
			Method: zip.Deflate,
		}

		writer, err := w.CreateHeader(header)
		if err != nil {
			return err
		}

		_, err = writer.Write(data)
		if err != nil {
			return err
		}
	}

	return nil
}

func isVersionTxt(name string) bool {
	return filepath.Base(name) == "patch.txt"
}

func isFuncVersion(name string) bool {
	return filepath.Base(name) == "patch.version"
}

func processVersionTxt(
	data []byte,
	fullVersion string,
	buildDateTime string,
	coreVersion string,
) []byte {

	text := string(data)

	reBuild := regexp.MustCompile(`Build version\s*:.*`)
	reDate := regexp.MustCompile(`Compile date/time\s*:.*`)
	reCore := regexp.MustCompile(`Core build version\s*:.*`)

	text = reBuild.ReplaceAllString(text,
		fmt.Sprintf("Build version      : %s", fullVersion))

	text = reDate.ReplaceAllString(text,
		fmt.Sprintf("Compile date/time  : %s", formatDate(buildDateTime)))

	text = reCore.ReplaceAllString(text,
		fmt.Sprintf("Core build version : %s", coreVersion))

	return []byte(text)
}

func processFuncVersion(
	data []byte,
	fullVersion string,
	buildDateTime string,
) []byte {

	text := string(data)

	reVer := regexp.MustCompile(`build.version=.*`)
	reDate := regexp.MustCompile(`build.date=.*`)

	text = reVer.ReplaceAllString(text,
		fmt.Sprintf("build.version=%s", fullVersion))

	text = reDate.ReplaceAllString(text,
		fmt.Sprintf("build.date=%s", formatDate(buildDateTime)))

	return []byte(text)
}

func formatDate(dt string) string {
	t, err := time.Parse("2006-01-02T15:04", dt)
	if err != nil {
		return dt
	}

	return t.Format("2006-01-02 15:04")
}

func isAltersSQL(name string) bool {
	return filepath.Base(name) == "patch_.sql"
}

func processAltersSQL(data []byte, appVersion, finalVersion string) ([]byte, error) {

	// decode win1251 → utf8
	reader := transform.NewReader(bytes.NewReader(data), charmap.Windows1251.NewDecoder())
	decoded, err := io.ReadAll(reader)
	if err != nil {
		return nil, err
	}

	text := string(decoded)

	// --- 1. заменить prompt ---
	rePrompt := regexp.MustCompile(`prompt\s+--.*патч\s+[\d\._fix]+`)
	text = rePrompt.ReplaceAllString(text,
		fmt.Sprintf("prompt -- прикладной патч %s", appVersion))

	// --- 2. заменить INSERT ---
	reInsert := regexp.MustCompile(`INSERT INTO PATCH_VERSIONS\s*\([^\)]*\)\s*VALUES\s*\([^\)]*\)`)

	newInsert := fmt.Sprintf(
		"INSERT INTO PATCH_VERSIONS (FUNC_VERSION, CORE_VERSION) VALUES ('%s', '%s')",
		appVersion,
		finalVersion,
	)

	text = reInsert.ReplaceAllString(text, newInsert)

	// encode обратно utf8 → win1251
	var buf bytes.Buffer
	writer := transform.NewWriter(&buf, charmap.Windows1251.NewEncoder())

	_, err = writer.Write([]byte(text))
	if err != nil {
		return nil, err
	}

	writer.Close()

	return buf.Bytes(), nil
}
