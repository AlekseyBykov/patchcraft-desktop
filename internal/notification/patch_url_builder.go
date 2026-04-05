// patch_url_builder.go
package notification

import (
	"fmt"
	"strconv"
	"strings"
)

const patchBase = "ftp://patch@hftp/opt/patch/"

const sqlBase = "ftp://patch@hftp/opt/patch/SQL/"

func BuildPatchUrls(version string) PatchUrls {
	return PatchUrls{
		PatchUrl: patchBase + "PATCH_" + version,
		SqlUrl:   sqlBase + "alters." + normalize(version) + ".sql",
	}
}

func normalize(version string) string {
	parts := strings.Split(version, ".")
	num, _ := strconv.Atoi(parts[2])

	return fmt.Sprintf("%s.%s.%03d", parts[0], parts[1], num)
}
