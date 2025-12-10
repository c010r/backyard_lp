# Deployment Guide: backyardbar.fun

This document describes how to deploy the Backyard Pub launch site to a shared Ubuntu VPS that already hosts another domain. It assumes root or sudo SSH access to the VPS and basic familiarity with Linux command line tools.

## 1. Prerequisites
- **Local machine** with Node.js 18+ and npm installed for building the project.
- **VPS** running Ubuntu 20.04+ (adjust commands as needed for other distributions).
- **SSH access** to the VPS with the ability to run `sudo`.
- **Domain control** for `backyardbar.fun` (via your DNS provider).
- **Nginx** and **Certbot** on the VPS. If the other site on the server already uses them, verify their versions and reuse the existing setup.

## 2. DNS Configuration
1. In your DNS provider panel, create an `A` record for `backyardbar.fun` pointing to the VPS public IP address.
2. (Optional) Add `www` as a CNAME to `backyardbar.fun` if you plan to serve both hostnames.
3. Allow up to 30 minutes for DNS propagation.

## 3. Prepare the VPS (one time)
```bash
sudo apt update
sudo apt install nginx certbot python3-certbot-nginx git curl -y
```
If Node.js is not present, install it:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y
```

## 4. Create Web Root Structure
Keep each site on the VPS in its own directory to avoid conflicts.
```bash
sudo mkdir -p /var/www/backyardbar.fun
sudo chown -R $USER:$USER /var/www/backyardbar.fun
```
If the other domain uses `/var/www/othersite`, no changes are needed—just leave that directory untouched.

## 5. Upload or Clone the Project
Option A – **Git clone** (recommended if the repo is hosted remotely):
```bash
cd ~
git clone <your_repo_url> backyard-pub-launch
```

Option B – **Upload build artifacts**: build locally (Section 6) and transfer the `dist` folder to `/var/www/backyardbar.fun` via `scp` or SFTP.

## 6. Build for Production
Run the build either locally or directly on the VPS.

### Local build
```bash
npm install
npm run build
```
Copy the generated `dist` contents to `/var/www/backyardbar.fun`.

### VPS build (if the repo was cloned on the server)
```bash
cd ~/backyard-pub-launch
npm install --production=false
npm run build
rsync -av --delete dist/ /var/www/backyardbar.fun/
```
`rsync --delete` ensures removed files are purged from the deployment directory.

## 7. Configure Nginx
Create a new server block so the existing site remains untouched.
```bash
sudo nano /etc/nginx/sites-available/backyardbar.fun
```
Paste the following configuration, adjusting the `root` path if needed:
```nginx
server {
    listen 80;
    listen [::]:80;
    server_name backyardbar.fun www.backyardbar.fun;

    root /var/www/backyardbar.fun;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    access_log /var/log/nginx/backyardbar.fun.access.log;
    error_log /var/log/nginx/backyardbar.fun.error.log;
}
```
Enable the site and test the config:
```bash
sudo ln -s /etc/nginx/sites-available/backyardbar.fun /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```
Verify that the other site still loads correctly before moving on.

## 8. Enable HTTPS with Certbot
```bash
sudo certbot --nginx -d backyardbar.fun -d www.backyardbar.fun
```
- Choose the option that redirects HTTP to HTTPS.
- Certbot modifies the Nginx config and sets up automatic renewals (via `systemctl status certbot.timer`).

## 9. Update Workflow
For each new release:
1. Build locally or on the VPS (`npm run build`).
2. Deploy the updated `dist` contents to `/var/www/backyardbar.fun/`.
3. Run `sudo systemctl reload nginx` if configuration changes were made.

Consider scripting these steps or using a CI pipeline if deployments become frequent.

## 10. Troubleshooting
- **Nginx fails to reload:** Run `sudo nginx -t` to view syntax errors; confirm file permissions under `/var/www/backyardbar.fun`.
- **SSL renewal issues:** Check `sudo journalctl -u certbot` and ensure port 80 is reachable.
- **Mixed content warnings:** Ensure all assets use HTTPS URLs.
- **White screen or wrong build:** Clear the browser cache and confirm that `dist` contains the expected files (`index.html`, `assets/`).
- **Port conflicts:** If another service binds to port 80 or 443, stop it or proxy behind Nginx.

## 11. Security and Maintenance
- Keep system packages updated (`sudo apt upgrade`).
- Restrict SSH access to trusted IPs or use key authentication.
- Monitor logs (`/var/log/nginx/backyardbar.fun.*`) for unexpected traffic.
- Schedule periodic backups of `/var/www/backyardbar.fun` and the Nginx configuration.

With this setup, `backyardbar.fun` serves the static build while coexisting cleanly with any other domain configured on the same VPS.
