// app.go - bridge UI ↔ backend
package main

import (
	"changeme/internal/nexus"
	"context"
	"encoding/base64"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"

	"changeme/internal/clients"
	"changeme/internal/config"
	"changeme/internal/email"
	"changeme/internal/notification"
	"changeme/internal/patch"
)

type App struct {
	ctx                       context.Context
	notificationService       *notification.NotificationService
	gitClient                 *clients.GitClient
	microPatchService         *patch.MicroPatchAnalysisService
	microPatchBuildService    *patch.MicroPatchBuildService
	microPatchMessageRenderer *notification.MicroPatchMessageRenderer
	nexusUploader             *nexus.NexusUploader
	microTaskBuildService     *patch.MicroTaskBuildService
	microTaskMessageRenderer  *notification.MicroTaskMessageRenderer
	impactService             *patch.ImpactService
}

func NewApp(cfg *config.Config) *App {
	jiraClient := clients.NewJiraClient(cfg)

	letterRenderer, err := notification.NewAppPatchLetterRenderer()
	if err != nil {
		panic(err)
	}

	messageRenderer, err := notification.NewAppPatchMessageRenderer()
	if err != nil {
		panic(err)
	}

	mailSender := email.NewSMTPSender(&cfg.Mail)

	matrixSender := clients.NewMatrixSender(cfg)

	gitClient := clients.NewGitClient(cfg.RepoDir)

	tagFinder := clients.NewGitTagFinder(cfg.RepoDir)

	microPatchService := patch.NewMicroPatchAnalysisService(tagFinder)

	microPatchBuildService := patch.NewMicroPatchBuildService("work/patches")

	notificationService := notification.NewNotificationService(
		jiraClient,
		letterRenderer,
		messageRenderer,
		mailSender,
		matrixSender,
	)

	microPatchMessageRenderer, err := notification.NewMicroPatchMessageRenderer()
	if err != nil {
		panic(err)
	}

	nexusUploader := nexus.NewNexusUploader(
		cfg.Nexus.URL,
		cfg.Nexus.Repository,
		cfg.Nexus.Username,
		cfg.Nexus.Password,
	)

	microTaskBuildService := patch.NewMicroTaskBuildService("work/patches")

	microTaskMessageRenderer, _ := notification.NewMicroTaskMessageRenderer()

	impactService := patch.NewImpactService(cfg.RepoDir)

	return &App{
		notificationService:       notificationService,
		gitClient:                 gitClient,
		microPatchService:         microPatchService,
		microPatchBuildService:    microPatchBuildService,
		microPatchMessageRenderer: microPatchMessageRenderer,
		nexusUploader:             nexusUploader,
		microTaskBuildService:     microTaskBuildService,
		microTaskMessageRenderer:  microTaskMessageRenderer,
		impactService:             impactService,
	}
}

func (a *App) PreviewPatchLetter(version string) string {
	html, err := a.notificationService.PreviewPatchLetter(version)
	if err != nil {
		return err.Error()
	}

	return html
}

func (a *App) SendPatchLetter(version string) string {
	err := a.notificationService.SendPatchLetter(version)
	if err != nil {
		return err.Error()
	}

	return "OK"
}

func (a *App) PreviewPatchMessage(version string) string {
	text, err := a.notificationService.PreviewPatchMessage(version)
	if err != nil {
		return err.Error()
	}
	return text
}

func (a *App) SendPatchMessage(message string) string {
	err := a.notificationService.SendPatchMessage(message)

	if err != nil {
		return err.Error()
	}
	return "OK"
}

func (a *App) FetchMicroPatchTags() string {
	out, err := a.gitClient.FetchTags()

	if err != nil {
		return err.Error()
	}

	if out == "" {
		return "Теги обновлены"
	}

	return out
}

func (a *App) AnalyzeMicroPatchVersion(baseVersion string) string {
	result, err := a.microPatchService.Analyze(baseVersion)

	if err != nil {
		return err.Error()
	}

	return result.Report
}

func (a *App) BuildMicroPatchZip(
	zipBase64 string,
	fileName string,
	appVersion string,
	finalVersion string,
	buildDateTime string,
	coreVersion string,
) (*patch.MicroPatchBuildResult, error) {

	data, err := base64.StdEncoding.DecodeString(zipBase64)
	if err != nil {
		return nil, err
	}

	tempFile := filepath.Join(os.TempDir(), fileName)

	err = os.WriteFile(tempFile, data, 0644)
	if err != nil {
		return nil, err
	}

	return a.microPatchBuildService.Build(
		tempFile,
		appVersion,
		finalVersion,
		buildDateTime,
		coreVersion,
	)
}

func (a *App) RevealMicroPatchZip(name string) {
	path := "work/patches"
	switch runtime.GOOS {

	case "linux":
		exec.Command("xdg-open", path).Start()
	case "windows":
		exec.Command("explorer", path).Start()
	case "darwin":
		exec.Command("open", path).Start()
	}
}

func (a *App) RevealMicroTaskZip(name string) {
	a.RevealMicroPatchZip(name)
}

func (a *App) PreviewMicroPatchMessage(
	microVersion string,
	patchUrl string,
	installTarget string,
	issues []string,
) (string, error) {

	data := notification.MicroPatchMessageData{
		MicroVersion:   microVersion,
		PatchUrl:       patchUrl,
		InstallTarget:  installTarget,
		Issues:         issues,
		IncludeSqlStep: true,
	}

	return a.microPatchMessageRenderer.Render(data)
}

func (a *App) SendMicroPatchMessage(message string) string {
	err := a.notificationService.SendMicroPatchMessage(message)

	if err != nil {
		return err.Error()
	}
	return "OK"
}

func (a *App) PublishMicroPatchToNexus(
	base64File string,
	fileName string,
	group string,
	artifact string,
	version string,
) (string, error) {

	data, err := base64.StdEncoding.DecodeString(base64File)
	if err != nil {
		return "", err
	}

	err = a.nexusUploader.Upload(
		group,
		artifact,
		version,
		fileName,
		data,
	)

	if err != nil {
		return "", err
	}

	return a.nexusUploader.BuildURL(group, artifact, version), nil
}

func (a *App) BuildMicroTaskZip(
	base64Zip string,
	fileName string,
	appVersion string,
	issues []string,
	buildDateTime string,
	coreVersion string,
) (*patch.MicroTaskBuildResult, error) {

	data, err := base64.StdEncoding.DecodeString(base64Zip)
	if err != nil {
		return nil, err
	}

	tempFile := filepath.Join(os.TempDir(), fileName)

	err = os.WriteFile(tempFile, data, 0644)
	if err != nil {
		return nil, err
	}

	return a.microTaskBuildService.Build(
		tempFile,
		appVersion,
		issues,
		buildDateTime,
		coreVersion,
	)
}

func (a *App) PreviewMicroTaskMessage(
	zipName string,
	issues []string,
	installTarget string,
	includeSql bool,
) (string, error) {

	label := map[string]string{
		"TARGET_1":   "TARGET_1",
		"TARGET_2":   "TARGET_2",
		"TARGET_1_2": "TARGET_1 и TARGET_2",
	}[installTarget]

	jiraURL := "https://your-jira/browse/" + issues[0]

	data := notification.MicroTaskMessageData{
		ZipName:            zipName,
		Issues:             issues,
		IncludeSqlStep:     includeSql,
		InstallTargetLabel: label,
		JiraURL:            jiraURL,
	}

	return a.microTaskMessageRenderer.Render(data)
}

func (a *App) SendMicroTaskMessage(message string) string {
	err := a.notificationService.SendMicroPatchMessage(message)
	if err != nil {
		return err.Error()
	}
	return "OK"
}

func (a *App) AnalyzeImpactByCommits(commits []string) ([]string, error) {
	return a.impactService.AnalyzeByCommits(commits)
}

func (a *App) AnalyzeImpact(files []string) ([]string, error) {
	return a.impactService.Analyze(files), nil
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}
