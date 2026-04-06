# PatchCraft Desktop

A desktop tool for automating patch creation (application patches, micro patches, task-based patches).

<p align="left">
  <img src="docs/images/patchcraft-desktop.png" alt="PatchCraft Desktop UI" width="800"/>
</p>

## Features

* Build ZIP patches from a prototype
* Automatically update versions
* Perform impact analysis based on commits
* Generate notifications (email / Matrix)
* Publish patches to Nexus

## Getting Started (Development)

### Requirements

* Go 1.22+
* Node.js 18+
* Wails CLI

Install Wails:

```bash
go install github.com/wailsapp/wails/v2/cmd/wails@latest
```

### Run in Dev Mode

```bash
wails dev
```

This will:

* Install frontend dependencies (Vite + React)
* Generate Go ↔ JS bindings
* Launch the desktop app

## Build

### Linux

```bash
wails build
```

Output:

```text
build/bin/PatchCraft
```

### Windows

```bash
wails build -platform windows/amd64
```

Output:

```text
build/bin/PatchCraft.exe
```

## Distribution Structure

### Linux

```text
PatchCraft-v1.0.0-linux/
│
├── PatchCraft
├── config.yaml
├── work/
└── patches/
```

### Windows

```text
PatchCraft-v1.0.0-windows/
│
├── PatchCraft.exe
├── config.yaml
├── work/
└── patches/
```

## Configuration

Example `config.yaml`:

```yaml
repo-dir: /path/to/repo

mail:
  smtp-host: smtp.example.com
  smtp-port: 587
  username: YOUR_USER
  password: YOUR_PASSWORD
  from: sender@example.com
  to: recipient@example.com

nexus:
  url: https://your-nexus-url
  repository: patch
  username: YOUR_USER
  password: YOUR_PASSWORD

jira:
  base-url: https://your-jira
  auth:
    username: YOUR_USER
    password: YOUR_PASSWORD

matrix:
  webhook:
    app-patch: YOUR_URL
    micro-patch: YOUR_URL
```

## Core Functionality

### Version Analysis

* Detects next patch version
* Builds patch URLs

### Impact Analysis

* Based on commit hashes
* Determines:

  * Changed files
  * Required JARs
  * Descriptor updates

### ZIP Builder

* Updates:

  * versions
  * SQL scripts (patch_.sql)
* Produces final archive

### Notifications

* Email (HTML templates)
* Matrix (text messages)

### Nexus Integration

* Uploads patches to repository

## Architecture

```text
React (UI)
   ↓
Wails bindings
   ↓
Go backend
   ↓
Services:
  - MicroPatch
  - MicroTask
  - Impact
```

## Advantages

* Single binary (no JVM required)
* No external runtime
* Fast startup
* Easy distribution
