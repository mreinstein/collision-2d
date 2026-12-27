# generate animated pngs in docs/ from all of the examples in figures/

node cli-figure-to-apng.js --module figures/aabb-segments-sweep1-indexed.js --count 245 --output docs/aabb-segments-sweep1-indexed.png

node cli-figure-to-apng.js --module figures/aabb-segment-sweep1.js --count 245 --output docs/aabb-segment-sweep1.png

node cli-figure-to-apng.js --module figures/aabb-aabb-overlap.js --count 3000 --output docs/aabb-aabb-overlap.png

node cli-figure-to-apng.js --module figures/aabb-aabb-contain.js --count 3000 --output docs/aabb-aabb-contain.png

node cli-figure-to-apng.js --module figures/aabb-aabb-sweep1.js --count 245 --output docs/aabb-aabb-sweep1.png

node cli-figure-to-apng.js --module figures/aabb-aabb-sweep2.js --count 245 --output docs/aabb-aabb-sweep2.png

node cli-figure-to-apng.js --module figures/aabb-point-overlap.js --count 1200 --output docs/aabb-point-overlap.png

node cli-figure-to-apng.js --module figures/aabb-segment-overlap.js --count 1600 --output docs/aabb-segment-overlap.png

node cli-figure-to-apng.js --module figures/ray-plane-distance.js --count 1200 --output docs/ray-plane-distance.png

node cli-figure-to-apng.js --module figures/segment-point-overlap.js --count 1200 --output docs/segment-point-overlap.png

node cli-figure-to-apng.js --module figures/segment-segment-overlap.js --count 1200 --output docs/segment-segment-overlap.png

node cli-figure-to-apng.js --module figures/segments-segment-overlap.js --count 1200 --output docs/segments-segment-overlap.png

node cli-figure-to-apng.js --module figures/segseg-closest.js --count 1200 --output docs/segseg-closest.png

node cli-figure-to-apng.js --module figures/segments-circle-sweep1.js --count 122 --output docs/segments-circle-sweep1.png

node cli-figure-to-apng.js --module figures/circle-circle-overlap.js --count 245 --output docs/circle-circle-overlap.png

node cli-figure-to-apng.js --module figures/triangle-point-overlap.js --count 1200 --output docs/triangle-point-overlap.png

node cli-figure-to-apng.js --module figures/obb-obb-overlap.js --count 1200 --output docs/obb-obb-overlap.png

node cli-figure-to-apng.js --module figures/obb-triangle-overlap.js --count 1200 --output docs/obb-triangle-overlap.png

node cli-figure-to-apng.js --module figures/cone-point-overlap.js --count 1200 --output docs/cone-point-overlap.png

node cli-figure-to-apng.js --module figures/ray-circle-overlap.js --count 1200 --output docs/ray-circle-overlap.png

node cli-figure-to-apng.js --module figures/segment-circle-overlap.js --count 1200 --output docs/segment-circle-overlap.png

node cli-figure-to-apng.js --module figures/point-polygon-overlap.js --count 1200 --output docs/point-polygon-overlap.png
