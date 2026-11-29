import JSZip from 'jszip';
import { THEME_FILES } from './themeFiles';
import { PLUGIN_FILES } from './pluginFiles';
import { generateWxrXml } from './wxrDemoContent';

export async function downloadThemeZip(): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('hangout-gh');

  THEME_FILES.forEach(file => {
    folder?.file(file.path, file.content);
  });

  const content = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(content, 'hangout-gh-theme.zip');
}

export async function downloadPluginZip(): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('hangout-gh-companion');

  PLUGIN_FILES.forEach(file => {
    folder?.file(file.path, file.content);
  });

  const content = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(content, 'hangout-gh-companion.zip');
}

export async function downloadFullPackageZip(): Promise<void> {
  const zip = new JSZip();
  const themeFolder = zip.folder('hangout-gh');
  THEME_FILES.forEach(file => {
    themeFolder?.file(file.path, file.content);
  });

  const pluginFolder = zip.folder('hangout-gh-companion');
  PLUGIN_FILES.forEach(file => {
    pluginFolder?.file(file.path, file.content);
  });

  zip.file('hangout-gh-demo-content.xml', generateWxrXml());
  zip.file('README-DEPLOYMENT.md', `# Hangout GH WordPress Deployment & Enterprise Security Guide

## Quick Install (3 Minutes)
1. **Upload Theme**: In WordPress Admin, navigate to **Appearance > Themes > Add New > Upload Theme**, select \`hangout-gh-theme.zip\`, and click **Activate**.
2. **Upload Companion Plugin**: Navigate to **Plugins > Add New > Upload Plugin**, select \`hangout-gh-companion.zip\`, and click **Activate**.
3. **Import Demo Content**: Go to **Tools > Import > WordPress**, and upload \`hangout-gh-demo-content.xml\`.
4. **Configure Settings**: Go to the **Hangout GH** tab in the sidebar to configure brand tagline, breaking news alerts, media disk optimizer, and WAF security shield.

## Enterprise Security & Hacker Defense (Active Out-of-the-Box)
- **Deep Packet Inspection WAF**: \`includes/security-shield.php\` actively sanitizes and blocks SQLi, XSS, and LFI attempts.
- **XML-RPC Blackhole**: \`xmlrpc.php\` is permanently disabled to overcome WPScan brute-force and DDoS amplification.
- **User Enumeration Blocked**: \`/wp-json/wp/v2/users\` and \`?author=1\` are locked down to authenticated admins.
- **Server Hardening**: Apply \`wp-security-rules.htaccess\` (Apache/LiteSpeed) or \`nginx-security-hardened.conf\` (Nginx) to block malicious scanner tools (sqlmap, nikto, acunetix) and protect \`wp-config.php\`.
- **Media Disk Saver**: Automatic transcode of audio to 96kbps voice profile and video streaming CDN offload reduces host storage by ~85%.

Brand Promise: **Hangout GH — Africa's Stories. Your World.**
`);

  const content = await zip.generateAsync({ type: 'blob' });
  triggerBlobDownload(content, 'hangout-gh-full-package.zip');
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
