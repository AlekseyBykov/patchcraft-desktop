package patch

import (
	"time"
)

func FormatDateTime(input string) string {
	if input == "" {
		return formatNow()
	}

	t, err := time.Parse("2006-01-02T15:04", input)
	if err != nil {
		return formatNow()
	}

	return t.Format("02.01.2006 15:04")
}

func formatNow() string {
	return time.Now().Format("02.01.2006 15:04")
}
