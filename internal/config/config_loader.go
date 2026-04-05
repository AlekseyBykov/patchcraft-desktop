// config_loader.go
package config

import (
	"os"

	"gopkg.in/yaml.v3"
)

type Config struct {
	RepoDir string `yaml:"repo-dir"`

	Mail   MailConfig   `yaml:"mail"`
	Nexus  NexusConfig  `yaml:"nexus"`
	Jira   JiraConfig   `yaml:"jira"`
	Matrix MatrixConfig `yaml:"matrix"`
}

type MatrixConfig struct {
	Webhook MatrixWebhook `yaml:"webhook"`
}

type MatrixWebhook struct {
	AppPatch   string `yaml:"app-patch"`
	MicroPatch string `yaml:"micro-patch"`
}

type MailConfig struct {
	SMTPHost string `yaml:"smtp-host"`
	SMTPPort int    `yaml:"smtp-port"`

	Username string `yaml:"username"`
	Password string `yaml:"password"`

	From string `yaml:"from"`
	To   string `yaml:"to"`
}

type NexusConfig struct {
	URL        string `yaml:"url"`
	Repository string `yaml:"repository"`
	Username   string `yaml:"username"`
	Password   string `yaml:"password"`
}

type JiraConfig struct {
	BaseURL string     `yaml:"base-url"`
	Auth    AuthConfig `yaml:"auth"`
}

type AuthConfig struct {
	Username string `yaml:"username"`
	Password string `yaml:"password"`
}

func Load(path string) (*Config, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, err
	}

	var cfg Config

	err = yaml.Unmarshal(data, &cfg)
	if err != nil {
		return nil, err
	}

	return &cfg, nil
}
