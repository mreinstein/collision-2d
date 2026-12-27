import { createCanvas } from '@napi-rs/canvas'
import sharp            from 'sharp'
import apng             from 'sharp-apng'


let m, c, o;

const args = process.argv.slice(2)

for (let i = 0; i < args.length - 1; i++) {
    const a = args[i]
    if (a === '--module' || a === '-m')
        m = args[i + 1]
    else if (a === '--count')
        c = parseInt(args[i + 1], 10)
    else if (a === '--output')
        o = args[i + 1]
}

if (!m) {
    console.error('module path not found, exiting')
    process.exit(1)
}

if (!c) {
    console.error('frame count not found, exiting')
    process.exit(1)
}

if (!o) {
    console.error('output not found, exiting')
    process.exit(1)
}

const CANVAS_WIDTH = 400
const CANVAS_HEIGHT = 180

const canvas = createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT)
const ctx = canvas.getContext('2d')

ctx.translate(0.5, 0.5)


const figure = await import(`./${m}`)


const ex = figure.default.init(ctx, CANVAS_WIDTH, CANVAS_HEIGHT)

//const FPS = 60

// setting this to 1/ 60 causes the circle/segment collision test to not work
// probably due to rounding precision?
// hardcoding this to a very close approximation seems to solve the problem
const DT = 0.01666 //1 / FPS

const raw = { width: CANVAS_WIDTH, height: CANVAS_HEIGHT, channels: 4 }
const frames = [ ]

for (let i = 0; i < c; i++) {
    figure.default.draw(ex, DT)
    const { data } = ctx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
    frames.push(sharp(Buffer.from(data.buffer), { raw }))
}

await apng.framesToApng(frames, o, { width: CANVAS_WIDTH, height: CANVAS_HEIGHT, delay: 16 })
