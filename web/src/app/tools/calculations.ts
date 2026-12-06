const ipv4Text = (address: number) =>
    [24, 16, 8, 0].map((shift) => (address >>> shift) & 255).join('.');

export function ipv4Subnet(input: string) {
    const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(0|[1-9]\d?)$/.exec(input.trim());
    if (!match) throw new Error('Enter an IPv4 address and prefix, such as 192.0.2.37/27.');
    const octets = match.slice(1, 5);
    const prefix = Number(match[5]);
    if (prefix > 32 || octets.some((o) => Number(o) > 255 || (o.length > 1 && o.startsWith('0')))) {
        throw new Error('Use octets from 0 to 255 without leading zeroes, and a prefix from /0 to /32.');
    }
    const address = octets.reduce((value, octet) => value * 256 + Number(octet), 0);
    const total = 2 ** (32 - prefix);
    const network = Math.floor(address / total) * total;
    const last = network + total - 1;
    const reserved = prefix < 31 ? 1 : 0;
    return {
        block: `${ipv4Text(network)}/${prefix}`,
        mask: ipv4Text(2 ** 32 - total),
        broadcast: prefix < 31 ? ipv4Text(last) : 'Not applicable',
        first: ipv4Text(network + reserved),
        last: ipv4Text(last - reserved),
        total,
        usable: total - 2 * reserved,
        convention: prefix === 31 ? 'Both addresses are endpoints on a point-to-point link (RFC 3021).' :
            prefix === 32 ? 'A /32 identifies a single address.' :
            'The conventional host range excludes the network and broadcast addresses; a cloud provider may reserve additional addresses.',
    };
}

export function analyzeCounts(input: string) {
    const chunks = input.trim().split(/(?:\s*,\s*|\s+)/);
    if (chunks.length < 6 || chunks.length > 120 ||
        chunks.some((chunk) => !/^\d{1,7}$/.test(chunk) || Number(chunk) > 1_000_000)) {
        throw new Error('Enter 6 to 120 non-negative whole counts (up to 1,000,000 each), separated by commas or whitespace.');
    }
    const values = chunks.map(Number);
    return values.map((value, index) => {
        if (index < 5) return { value, threshold: null, flagged: false };
        const previous = values.slice(index - 5, index);
        const sum = previous.reduce((total, n) => total + n, 0);
        const sumOfSquares = previous.reduce((total, n) => total + n * n, 0);
        const spread = previous.length * sumOfSquares - sum * sum;
        const threshold = (sum + 3 * Math.sqrt(spread)) / previous.length;
        // Compare with integers so floating-point rounding cannot flag a count equal to the limit.
        const difference = value * previous.length - sum;
        return { value, threshold, flagged: difference > 0 && difference * difference > 9 * spread };
    });
}
