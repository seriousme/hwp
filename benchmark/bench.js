const { setTimeout } = require('node:timers/promises')
const bench = require('fastbench')
const { forEach } = require('../index.js')
const { batch } = require('./batch.js')

const maxItems = 1000
const maxRuns = 100

async function * generator (numItems) {
  let ctr = 0
  while (ctr < numItems) {
    yield ctr++
  }
}
const fn = async () => {
  await setTimeout(10)
}

async function benchBatch (cb) {
  for await (const items of batch(generator(maxItems), fn, 16)) {
    await Promise.all(items)
  }
  cb()
}

async function benchForEach (cb) {
  await forEach(generator(maxItems), fn, 16)
  cb()
}

const benchTasks = [
  benchBatch,
  benchForEach
]
const run = bench(benchTasks, maxRuns)

run()
