import assert from 'node:assert/strict'
import test from 'node:test'
import { circleSweep2, contact } from '../collision-2d.js'

// Exercises sweep cases suggested by noonat/intersect's circle tests:
// https://github.com/noonat/intersect/blob/0c8a4b2/test/circle.test.ts
test('reports no collision if the moving circle stops short or moves away', () => {
    const fixed = [3, 7]
    const start = [11, 7]

    assert.equal(circleSweep2(3, fixed, fixed, 1, start, [8, 7], contact()), false)
    assert.equal(circleSweep2(3, fixed, fixed, 1, start, [19, 7], contact()), false)
})

test('reports the first touch at the circle edge when one circle is stationary', () => {
    const hit = contact()
    const fixed = [3, 7]

    assert.equal(circleSweep2(3, fixed, fixed, 1, [11, 7], [3, 7], hit), true)
    assert.equal(hit.time, 0.5)
    assert.deepEqual(Array.from(hit.position), [6, 7])
    assert.deepEqual(Array.from(hit.normal), [-1, 0])
})

test('reports an initial overlap even without displacement', () => {
    const hit = contact()
    const a = [3, 7]
    const b = [6, 7]

    assert.equal(circleSweep2(3, a, a, 1, b, b, hit), true)
    assert.equal(hit.time, 0)
})

test('uses both displacements when both circles move', () => {
    const hit = contact()

    assert.equal(circleSweep2(2, [2, 4], [10, 4], 2, [14, 4], [6, 4], hit), true)
    assert.equal(hit.time, 0.5)
    assert.deepEqual(Array.from(hit.position), [8, 4])
    assert.deepEqual(Array.from(hit.normal), [-1, 0])
})
