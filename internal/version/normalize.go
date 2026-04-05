package version

import "strings"

func NormalizeVersion(v string) string {
	v = strings.TrimSpace(v)

	v = strings.ReplaceAll(v, "Т", "T")

	return v
}
