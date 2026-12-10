/**
 * ============================================================================
 * CALCULATEUR IPv4 / CIDR PUR JAVASCRIPT — Terminal & Modale Ctrl+K
 * ============================================================================
 * Calcule sans aucune dépendance : adresse réseau, masque, masque inversé
 * (wildcard), broadcast, plage d'hôtes utilisables, nombre d'hôtes et portée.
 */

function ipToUint32(ipStr) {
  const parts = ipStr.trim().split('.');
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    value = ((value << 8) | n) >>> 0;
  }
  return value;
}

function uint32ToIp(num) {
  const n = num >>> 0;
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
}

function getIpScope(ipUint, lang = 'fr') {
  const o1 = (ipUint >>> 24) & 255;
  const o2 = (ipUint >>> 16) & 255;
  const isFr = lang === 'fr';

  if (o1 === 10 || (o1 === 172 && o2 >= 16 && o2 <= 31) || (o1 === 192 && o2 === 168)) {
    return isFr ? 'Privée (RFC 1918)' : 'Private (RFC 1918)';
  }
  if (o1 === 127) {
    return isFr ? 'Loopback (RFC 1122)' : 'Loopback (RFC 1122)';
  }
  if (o1 === 169 && o2 === 254) {
    return isFr ? 'Link-Local (RFC 3927)' : 'Link-Local (RFC 3927)';
  }
  if (o1 === 100 && o2 >= 64 && o2 <= 127) {
    return isFr ? 'CGNAT partagée (RFC 6598)' : 'Shared CGNAT (RFC 6598)';
  }
  if (o1 >= 224 && o1 <= 239) {
    return isFr ? 'Multicast (RFC 5771)' : 'Multicast (RFC 5771)';
  }
  if (o1 >= 240 || o1 === 0) {
    return isFr ? 'Réservée' : 'Reserved';
  }
  return isFr ? 'Publique (Routable Internet)' : 'Public (Internet Routable)';
}

/**
 * Analyse une notation CIDR (ex: "10.20.0.0/22" ou "192.168.1.45/26").
 * Retourne `{ ok: true, ... }` ou `{ ok: false, error }`.
 */
export function calculateSubnet(input, lang = 'fr') {
  const cleaned = String(input || '').trim();
  const match = cleaned.match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/);
  if (!match) {
    return {
      ok: false,
      error:
        lang === 'fr'
          ? 'Format invalide. Exemple attendu : 10.20.0.0/22 ou 192.168.1.45/26'
          : 'Invalid format. Expected example: 10.20.0.0/22 or 192.168.1.45/26',
    };
  }

  const ipUint = ipToUint32(match[1]);
  const prefix = Number(match[2]);
  if (ipUint === null || Number.isNaN(prefix) || prefix < 0 || prefix > 32) {
    return {
      ok: false,
      error:
        lang === 'fr'
          ? 'Adresse IPv4 ou préfixe (/0 à /32) invalide.'
          : 'Invalid IPv4 address or CIDR prefix (/0 to /32).',
    };
  }

  const maskUint = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const wildcardUint = (~maskUint) >>> 0;
  const networkUint = (ipUint & maskUint) >>> 0;
  const broadcastUint = (networkUint | wildcardUint) >>> 0;

  const totalAddresses = Math.pow(2, 32 - prefix);
  let usableHosts;
  let firstUsable;
  let lastUsable;

  if (prefix === 32) {
    usableHosts = 1;
    firstUsable = uint32ToIp(networkUint);
    lastUsable = uint32ToIp(networkUint);
  } else if (prefix === 31) {
    // RFC 3021 point-to-point link
    usableHosts = 2;
    firstUsable = uint32ToIp(networkUint);
    lastUsable = uint32ToIp(broadcastUint);
  } else {
    usableHosts = Math.max(0, totalAddresses - 2);
    firstUsable = uint32ToIp((networkUint + 1) >>> 0);
    lastUsable = uint32ToIp((broadcastUint - 1) >>> 0);
  }

  const locale = lang === 'fr' ? 'fr-FR' : 'en-US';

  return {
    ok: true,
    input: `${uint32ToIp(ipUint)}/${prefix}`,
    cidr: `${uint32ToIp(networkUint)}/${prefix}`,
    prefix,
    network: uint32ToIp(networkUint),
    mask: uint32ToIp(maskUint),
    wildcard: uint32ToIp(wildcardUint),
    broadcast: uint32ToIp(broadcastUint),
    firstUsable,
    lastUsable,
    usableHosts,
    usableHostsFormatted: usableHosts.toLocaleString(locale),
    totalAddressesFormatted: totalAddresses.toLocaleString(locale),
    scope: getIpScope(networkUint, lang),
  };
}
