package notification

type MicroPatchMessageData struct {
	MicroVersion   string
	PatchUrl       string
	InstallTarget  string
	Issues         []string
	IncludeSqlStep bool
}
