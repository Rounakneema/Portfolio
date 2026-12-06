import { strict as assert } from 'node:assert';
import { test } from 'node:test';
// @ts-expect-error Node strip-types runner needs explicit TypeScript extensions.
import { analyzeCounts, ipv4Subnet } from './calculations.ts';
// @ts-expect-error Node strip-types runner needs explicit TypeScript extensions.
import { inventory } from './inventory.ts';
// @ts-expect-error Node strip-types runner needs explicit TypeScript extensions.
import { rbacSample } from './sample.ts';

test('IPv4 arithmetic and edge prefixes', () => {
    assert.deepEqual(ipv4Subnet('192.0.2.37/27'), {
        block: '192.0.2.32/27', mask: '255.255.255.224', broadcast: '192.0.2.63',
        first: '192.0.2.33', last: '192.0.2.62', total: 32, usable: 30,
        convention: 'The conventional host range excludes the network and broadcast addresses; a cloud provider may reserve additional addresses.',
    });
    const root = ipv4Subnet('255.255.255.255/0');
    assert.equal(root.block, '0.0.0.0/0');
    assert.equal(root.total, 2 ** 32);
    assert.equal(root.broadcast, '255.255.255.255');
    assert.equal(ipv4Subnet('192.0.2.1/31').usable, 2);
    assert.equal(ipv4Subnet('192.0.2.1/31').first, '192.0.2.0');
    assert.equal(ipv4Subnet('192.0.2.1/32').last, '192.0.2.1');
    for (const bad of ['255.256.0.1/24', '2001:db8::/32', '192.0.2.1/33', '019.0.2.1/15']) {
        assert.throws(() => ipv4Subnet(bad));
    }
});

test('RBAC inventories only v1 definitions and resolves namespaced references', () => {
    const sample = JSON.parse(rbacSample);
    const baseline = inventory(rbacSample);
    assert.equal(baseline.roles.length, 2);
    assert.equal(baseline.bindings[0].resolved, true);
    assert.deepEqual(baseline.bindings[0].subjects, ['ServiceAccount: demo/dashboard']);
    assert.equal(inventory(JSON.stringify(sample.items[1])).bindings[0].resolved, false);
    sample.items[1].metadata.namespace = 'another';
    assert.equal(inventory(JSON.stringify(sample.items)).bindings[0].resolved, false);
    sample.items[1].roleRef = { ...sample.items[1].roleRef, kind: 'ClusterRole', name: 'event-reader' };
    assert.equal(inventory(JSON.stringify(sample.items)).bindings[0].resolved, true);
    assert.throws(() => inventory('{"kind":"Config","apiVersion":"v1"}'));
});

test('log counts use only the previous five buckets and require an above-threshold count', () => {
    const rows = analyzeCounts('10,\n10 10 10 10,10,11,12');
    assert.equal(rows[4].threshold, null);
    assert.equal(rows[5].threshold, 10);
    assert.equal(rows[5].flagged, false);
    assert.equal(rows[6].flagged, true);
    assert.equal(rows[7].threshold, 11.4);
    assert.equal(rows[7].flagged, true);
    assert.equal(analyzeCounts("7 7 7 7 12 14")[5].flagged, false);
    for (const bad of ['0 1 2', '0 0 0 0 0 -1', '0,0,0,0,0,,1', '0 0 0 0 0 1.25']) {
        assert.throws(() => analyzeCounts(bad));
    }
});
