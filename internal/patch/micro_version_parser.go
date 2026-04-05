// micro_version_parser.go
package patch

import (
	"fmt"
	"strconv"
	"strings"
)

func DecrementBaseVersion(base string) (string, error) {
	pos := strings.LastIndex(base, "T")

	if pos < 0 {
		return "", fmt.Errorf("некорректный формат версии: %s", base)
	}

	prefix := base[:pos+1]

	num, err := strconv.Atoi(base[pos+1:])
	if err != nil {
		return "", err
	}

	if num == 0 {
		return "", fmt.Errorf("версия кончилась: %s", base)
	}

	prev := num - 1

	if prev < 10 {
		return fmt.Sprintf("%s0%d", prefix, prev), nil
	}

	return fmt.Sprintf("%s%d", prefix, prev), nil
}

func ExtractFixNumber(tag string) int {
	pos := strings.LastIndex(tag, "_fix")

	if pos < 0 {
		return -1
	}

	n, err := strconv.Atoi(tag[pos+4:])

	if err != nil {
		return -1
	}

	return n
}
