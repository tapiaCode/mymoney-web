import { reactive } from 'vue'

const githubRepo = import.meta.env.VITE_GITHUB_REPO || 'tapiaCode/mymoney-web'
const apkAssetName = import.meta.env.VITE_APK_ASSET_NAME || 'mymoney.apk'

export const RELEASE = reactive({
  appName: 'MyMoney',
  version: '1.0.0',
  versionCode: 1,
  githubRepo,
  apkAssetName,
  apkUrl: `https://github.com/${githubRepo}/releases/latest/download/${apkAssetName}`,
  releasesPageUrl: `https://github.com/${githubRepo}/releases`,
  apkFileName: apkAssetName,
  sizeLabel: '3.8 MB',
  sha256: '',
  releaseLive: false,
  packageId: 'bo.mymoney.app',
  minAndroid: 'Android 5.1+',
  updatedAt: 'Última versión',
  city: 'Santa Cruz de la Sierra, Bolivia',
  developerName: 'tapiaCode',
  developerGithub: 'https://github.com/tapiaCode',
  whatsapp: '59179007521',
  whatsappDisplay: '+591 79007521',
  email: 'burbujeuky@gmail.com',
  trialDays: 7,
  priceMonthlyBs: 50,
  maxCollectors: 5,
})

function formatSizeMb(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return RELEASE.sizeLabel
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatPublishedDate(iso) {
  if (!iso) return RELEASE.updatedAt
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return RELEASE.updatedAt
  return new Intl.DateTimeFormat('es-BO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

function extractSha256(asset, body) {
  const digest = typeof asset?.digest === 'string' ? asset.digest : ''
  const digestMatch = digest.match(/^sha256:([a-f0-9]{64})$/i)
  if (digestMatch) return digestMatch[1].toLowerCase()

  const bodyText = typeof body === 'string' ? body : ''
  const bodyMatch = bodyText.match(/sha-?256\s*[:=]\s*`?([a-f0-9]{64})`?/i)
  return bodyMatch ? bodyMatch[1].toLowerCase() : ''
}

export async function hydrateReleaseMeta() {
  if (import.meta.env.VITE_ENABLE_GITHUB_API === 'false') return
  try {
    const res = await fetch(`https://api.github.com/repos/${RELEASE.githubRepo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return
    const data = await res.json()
    const assets = Array.isArray(data.assets) ? data.assets : []
    const asset =
      assets.find((a) => a.name === RELEASE.apkAssetName) ||
      assets.find((a) => typeof a.name === 'string' && a.name.toLowerCase().endsWith('.apk'))

    if (data.tag_name) {
      RELEASE.version = String(data.tag_name).replace(/^v/i, '')
    }
    if (data.published_at) {
      RELEASE.updatedAt = formatPublishedDate(data.published_at)
    }
    if (asset) {
      RELEASE.apkFileName = asset.name
      if (asset.browser_download_url) RELEASE.apkUrl = asset.browser_download_url
      RELEASE.sizeLabel = formatSizeMb(asset.size)
      RELEASE.sha256 = extractSha256(asset, data.body)
    }
    RELEASE.releaseLive = true
  } catch {
    // Keep permanent GitHub Releases latest/download URL fallback if offline or unpublished
  }
}

export function whatsappUrl(text) {
  return `https://wa.me/${RELEASE.whatsapp}?text=${encodeURIComponent(text)}`
}

export function formatBs(amount) {
  const n = Number(amount) || 0
  return `Bs. ${n.toLocaleString('es-BO', {
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`
}
